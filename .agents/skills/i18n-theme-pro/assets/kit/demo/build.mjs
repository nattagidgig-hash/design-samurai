#!/usr/bin/env node
/*
 * Builds the demo into ONE offline HTML file: dist/index.html
 *   node build.mjs
 * 1. Renders the default language (Thai) into every data-i18n element and data-i18n-attr attribute,
 *    so the page reads correctly with JavaScript off.
 * 2. Inlines the Samurai tokens, kit CSS, init script, dictionaries and runtime. No network, no fetch(),
 *    so it also works from file:// and offline.
 * Fails (exit 1) if a key used in the markup is missing from the default dictionary.
 * The same steps belong in a project's own export script (for example tools/export.mjs).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const kit = join(here, '..');
const read = (p) => readFileSync(p, 'utf8');

const DEFAULT = 'th';
const LANGS = ['th', 'en'];
const dicts = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read(join(here, 'i18n', `${l}.json`)))]));

const lookup = (lang, key) => key.split('.').reduce((v, k) => (v && typeof v === 'object' ? v[k] : undefined), dicts[lang]);
const missing = [];
const t = (key) => {
  const v = lookup(DEFAULT, key);
  if (typeof v !== 'string') { missing.push(key); return ''; }
  return v;
};
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');
/* JSON inside <script>: escape "<" so "</script>" in a translation cannot end the tag. */
const safeJson = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
/* Inline JS: a literal "</script" in a comment or string would end the tag early. */
const safeJs = (s) => s.replace(/<\/script/gi, '<\\/script');

let html = read(join(here, 'index.src.html'));

/* Replacement functions, not strings: a "$&" or "$'" in inlined code must not be read as a pattern. */
html = html.replace('<!-- inline:switchers -->', () => read(join(kit, 'switchers.html')).replace(/<!--[\s\S]*?-->\s*/, ''));

/* Text: <tag ... data-i18n="key" ...></tag>  (source elements are written empty) */
html = html.replace(/<(\w+)((?:[^>"]|"[^"]*")*?\sdata-i18n="([^"]+)"(?:[^>"]|"[^"]*")*)><\/\1>/g,
  (m, tag, attrs, key) => `<${tag}${attrs}>${escText(t(key))}</${tag}>`);

/* Attributes: data-i18n-attr="alt:key;aria-label:key2" -> set or replace each attribute */
html = html.replace(/<(\w+)((?:[^>"]|"[^"]*")*?\sdata-i18n-attr="([^"]+)"(?:[^>"]|"[^"]*")*?)(\/?)>/g,
  (m, tag, attrs, spec, selfClose) => {
    for (const pair of spec.split(';')) {
      const i = pair.indexOf(':');
      if (i < 1) continue;
      const name = pair.slice(0, i).trim();
      const value = escAttr(t(pair.slice(i + 1).trim()));
      const re = new RegExp(`\\s${name}="[^"]*"`);
      attrs = re.test(attrs) ? attrs.replace(re, ` ${name}="${value}"`) : `${attrs} ${name}="${value}"`;
    }
    return `<${tag}${attrs}${selfClose}>`;
  });

if (missing.length) {
  console.error(`Missing in ${DEFAULT}.json: ${[...new Set(missing)].join(', ')}`);
  process.exit(1);
}

const tokens = read(join(kit, '..', '..', '..', 'design-system-pro', 'assets', 'tokens.css'))
  .replace(/^@import[^\n]*\n/gm, '')
  .replace(/^@theme inline \{[\s\S]*?^\}\n/m, '')
  .replace(/^@custom-variant[^\n]*\n/gm, '');

html = html
  .replace('<!-- inline:init -->', () => `<script>${safeJs(read(join(kit, 'prefs-init.js')))}</script>`)
  .replace('<!-- inline:css -->', () => `<style>${tokens}\n${read(join(kit, 'switchers.css'))}</style>`)
  .replace('<!-- inline:dict -->', () => `<script type="application/json" id="i18n-dict">${safeJson(dicts)}</script>`)
  .replace('<!-- inline:runtime -->', () => `<script>${safeJs(read(join(kit, 'prefs.js')))}</script>`);

mkdirSync(join(here, 'dist'), { recursive: true });
writeFileSync(join(here, 'dist', 'index.html'), html);
console.log(`Built dist/index.html (${(html.length / 1024).toFixed(1)} KB, languages: ${LANGS.join(', ')})`);
