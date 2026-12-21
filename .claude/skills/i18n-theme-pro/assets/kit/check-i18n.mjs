#!/usr/bin/env node
/*
 * Design Samurai - i18n + theme kit: static translation check. No dependencies.
 *
 *   node check-i18n.mjs --dict src/i18n --default th --src src [--src public/index.html]
 *
 * Errors (exit 1):
 *   - a key is missing from one language, or present in only one language
 *   - an empty value
 *   - {placeholders} differ between languages
 *   - Thai letters inside a non-Thai dictionary (untranslated copy)
 *   - a key used in source (data-i18n, data-i18n-attr, t('key')) that the default dictionary lacks
 *   - an element with data-i18n that also contains child elements (switching would delete them)
 * Warnings: keys defined but never used in the scanned source (dynamic keys can trigger this).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const all = [];
  args.forEach((a, i) => { if (a === `--${name}`) all.push(args[i + 1]); });
  return all.length ? all : fallback;
};
const dictDir = opt('dict', ['src/i18n'])[0];
const DEFAULT = opt('default', ['th'])[0];
const srcPaths = opt('src', ['src']);
const SRC_EXT = new Set(['.astro', '.html', '.js', '.mjs', '.ts', '.tsx', '.jsx', '.vue', '.svelte']);
const THAI = /[\u0E01-\u0E3A\u0E40-\u0E5B]/;

const errors = [];
const warnings = [];

const flatten = (obj, prefix = '', out = {}) => {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
};
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

const dicts = {};
for (const f of readdirSync(dictDir).filter((f) => f.endsWith('.json'))) {
  try {
    dicts[basename(f, '.json')] = flatten(JSON.parse(readFileSync(join(dictDir, f), 'utf8')));
  } catch (e) {
    errors.push(`${f}: invalid JSON (${e.message})`);
  }
}
if (!dicts[DEFAULT]) {
  console.error(`No ${DEFAULT}.json in ${dictDir}`);
  process.exit(1);
}

const langs = Object.keys(dicts);
const allKeys = new Set(langs.flatMap((l) => Object.keys(dicts[l])));
for (const key of allKeys) {
  for (const l of langs) {
    const v = dicts[l][key];
    if (v === undefined) { errors.push(`${l}: missing "${key}"`); continue; }
    if (typeof v !== 'string') { errors.push(`${l}: "${key}" is not a string`); continue; }
    if (!v.trim()) errors.push(`${l}: "${key}" is empty`);
    if (l !== 'th' && THAI.test(v)) errors.push(`${l}: "${key}" contains Thai text: ${v}`);
    const base = dicts[DEFAULT][key];
    if (l !== DEFAULT && typeof base === 'string' && placeholders(v) !== placeholders(base)) {
      errors.push(`${l}: "${key}" placeholders {${placeholders(v)}} differ from ${DEFAULT} {${placeholders(base)}}`);
    }
  }
}

const files = [];
const walk = (p) => {
  let st;
  try { st = statSync(p); } catch { return; }
  if (st.isDirectory()) {
    for (const f of readdirSync(p)) if (!['node_modules', 'dist', '.git', '.astro'].includes(f)) walk(join(p, f));
  } else if (SRC_EXT.has(extname(p))) files.push(p);
};
srcPaths.forEach(walk);

const used = new Set();
const mentioned = new Set();
const prefixes = new Set();
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/data-i18n="([^"{}]+)"/g)) used.add(m[1]);
  for (const m of src.matchAll(/data-i18n-attr="([^"{}]+)"/g)) {
    m[1].split(';').forEach((pair) => { const k = pair.split(':')[1]; if (k) used.add(k.trim()); });
  }
  for (const m of src.matchAll(/\bt\(\s*['"`]([a-zA-Z0-9_.-]+)['"`]/g)) {
    if (m[1].endsWith('.')) prefixes.add(m[1]); /* t('pricing.' + id + '.name'): dynamic */
    else used.add(m[1]);
  }
  /* Any quoted string that is exactly a known key counts as used (setAttribute('data-i18n', 'errors.x')). */
  for (const m of src.matchAll(/['"`]([a-zA-Z][a-zA-Z0-9_-]*(?:\.[a-zA-Z0-9_-]+)+)['"`]/g)) {
    if (m[1] in dicts[DEFAULT]) mentioned.add(m[1]);
  }
  for (const m of src.matchAll(/<(\w+)[^>]*\sdata-i18n="[^"]+"[^>]*>([\s\S]*?)<\/\1>/g)) {
    if (/<[a-zA-Z]/.test(m[2])) errors.push(`${file}: <${m[1]} data-i18n> has child elements; wrap the text in its own element`);
  }
}
for (const key of used) {
  if (!(key in dicts[DEFAULT])) errors.push(`source uses "${key}" but ${DEFAULT}.json does not define it`);
}
for (const key of Object.keys(dicts[DEFAULT])) {
  if (used.has(key) || mentioned.has(key) || [...prefixes].some((p) => key.startsWith(p))) continue;
  warnings.push(`unused key "${key}"`);
}

warnings.forEach((w) => console.warn(`warn  ${w}`));
errors.forEach((e) => console.error(`error ${e}`));
console.log(`i18n check: ${langs.join(', ')} | ${allKeys.size} keys | ${files.length} source files | ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
