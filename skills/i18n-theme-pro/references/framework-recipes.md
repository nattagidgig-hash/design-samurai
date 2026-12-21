# Framework recipes

The kit is framework-free. The rule that decides the wiring: **who owns the text nodes?** In static output (Astro, Eleventy, Hugo, plain HTML, server templates) the browser DOM is yours, so `prefs.js` rewrites text directly. In a client UI library (React, Vue, Svelte) the library owns the DOM, so language lives in the library's state and only the theme uses the kit's init script.

## Astro (static output)

Verified: the two files below, copied verbatim into a fresh Astro 7.5.2 project, built and passed all 34 kit tests.

```
src/
  i18n/
    th.json
    en.json
    index.ts
  scripts/
    prefs-init.js        <- assets/kit/prefs-init.js
    prefs.js             <- assets/kit/prefs.js
  components/
    LanguageSwitcher.astro
    ThemeSwitcher.astro
  layouts/
    Base.astro
```

`src/i18n/index.ts`

```ts
import th from './th.json';
import en from './en.json';

export const dictionaries = { th, en } as const;
export type Lang = keyof typeof dictionaries;
export const defaultLang: Lang = 'th';
export const languages = Object.keys(dictionaries) as Lang[];

export function t(key: string, vars?: Record<string, string | number>, lang: Lang = defaultLang): string {
  const read = (l: Lang) => key.split('.').reduce<any>((v, k) => (v && typeof v === 'object' ? v[k] : undefined), dictionaries[l]);
  let s = read(lang) ?? read(defaultLang);
  if (typeof s !== 'string') throw new Error(`i18n: missing key "${key}"`); // fail the build, never ship a key
  if (vars) s = s.replace(/\{(\w+)\}/g, (m: string, n: string) => (vars[n] != null ? String(vars[n]) : m));
  return s;
}

/* JSON for an inline <script>: "<" escaped so a translation can never close the tag. */
export const dictionaryJson = JSON.stringify(dictionaries).replace(/</g, '\\u003c');
```

`src/layouts/Base.astro`

```astro
---
import { t, dictionaryJson, languages, defaultLang } from '../i18n';
import initJs from '../scripts/prefs-init.js?raw';
import runtimeJs from '../scripts/prefs.js?raw';
import LanguageSwitcher from '../components/LanguageSwitcher.astro';
import ThemeSwitcher from '../components/ThemeSwitcher.astro';
const { titleKey = 'meta.title', descriptionKey = 'meta.description' } = Astro.props;
---
<html lang={defaultLang} data-default-lang={defaultLang} data-langs={languages.join(',')}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <script is:inline set:html={initJs}></script>
    <title data-i18n={titleKey}>{t(titleKey)}</title>
    <meta name="description" content={t(descriptionKey)} data-i18n-attr={`content:${descriptionKey}`} />
    <meta name="theme-color" content="white" data-theme-color-var="--ds-color-bg" />
  </head>
  <body>
    <header>
      <!-- logo, nav -->
      <div class="prefs" data-prefs><LanguageSwitcher /><ThemeSwitcher /></div>
    </header>
    <slot />
    <script type="application/json" id="i18n-dict" is:inline set:html={dictionaryJson}></script>
    <script is:inline set:html={runtimeJs}></script>
  </body>
</html>
```

In pages: `<h1 data-i18n="hero.title">{t('hero.title')}</h1>`, `<img src={img} alt={t('hero.imageAlt')} data-i18n-attr="alt:hero.imageAlt" />`.

`is:inline` matters: Astro bundles plain `<script>` tags as deferred modules, which would let the wrong theme paint first and would break a single-file export. `LanguageSwitcher.astro` and `ThemeSwitcher.astro` are the two halves of `assets/kit/switchers.html`; keep the Lucide SVG inline rather than adding an icon package for two icons.

With `<ClientRouter />`, inline scripts run again after each navigation; `prefs.js` detects that and calls `SitePrefs.refresh()` instead of binding twice. Per-language routes (`/en/`) are Astro's `i18n` config, if SEO for English is required (see `i18n.md`).

## Plain HTML, Vite, Eleventy, Hugo, server templates

Same as Astro: render Thai into the HTML at build or request time, put `prefs-init.js` inline first in `<head>`, the dictionary JSON and `prefs.js` at the end of `<body>`. `assets/kit/demo/build.mjs` is a complete example for a hand-written HTML site, including the single-file export.

## Next.js (App Router), React, Remix

React owns text, so do not let `prefs.js` rewrite React-rendered nodes: the next render or hydration would undo or fight it.

- Theme: inline `prefs-init.js` in the root layout's `<head>`, `suppressHydrationWarning` on `<html>`, and toggle with the same keys and attribute. `next-themes` with `attribute="data-theme"` and `storageKey="site-theme"` is an acceptable dependency if the project already uses it.
- Language: a client context.

```tsx
'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import th from '@/i18n/th.json';
import en from '@/i18n/en.json';

const dictionaries = { th, en } as const;
type Lang = keyof typeof dictionaries;
const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'th', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('th'); // server renders Thai
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('site-lang'); } catch {}
    if (saved === 'th' || saved === 'en') setLangState(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem('site-lang', l); } catch {} };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useT() {
  const { lang } = useContext(LangContext);
  return (key: string, vars?: Record<string, string | number>) => {
    const read = (l: Lang) => key.split('.').reduce<any>((v, k) => v?.[k], dictionaries[l]);
    let s: string = read(lang) ?? read('th') ?? '';
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, n) => (vars[n] != null ? String(vars[n]) : m));
    return s;
  };
}
```

A returning English visitor sees Thai for one frame before the effect runs; if that is unacceptable, use `[lang]` route segments and middleware that reads a `site-lang` cookie. Metadata (`title`, `description`) per language needs routes; with client-only switching update `document.title` in an effect. Build the page with designer-to-code-pro.

## Vue, Nuxt, Svelte, SvelteKit

Same split as React: theme through the init script in `index.html` or `app.html`, language in a reactive store (`ref`/`writable`) that reads and writes `site-lang` inside `try`, and a `t()` that reads the store. `vue-i18n` or `svelte-i18n` are fine if already installed; do not add them for two languages.

## Single-file HTML export (tools/export.mjs or similar)

The export must keep both systems working from file:// with no network:

1. Inline `prefs-init.js` as the first element in `<head>` that runs code.
2. Inline all CSS, including the token file with both `:root` and `[data-theme="dark"]` blocks.
3. Inline the dictionary JSON (`<` escaped as `\u003c`) and `prefs.js`. No `fetch()` of JSON files: file:// blocks it.
4. Escape `</script` inside any inlined JavaScript (`<\/script`); a comment containing it ends the tag early. This broke the kit's own first build.
5. Use replacement functions in `String.replace` (`html.replace(marker, () => code)`): a `$&` or `$'` in inlined code is otherwise read as a pattern.
6. Inline images as data URIs or keep them next to the file; check that photos are not affected by theme CSS.
7. Run the test suite against the exported file: `PREFS_URL=file:///abs/path/export.html npx playwright test prefs.spec.ts`.

## Token build (tools/tokens.mjs or similar)

- Emit one variable set for `:root` (Light) and one for `[data-theme="dark"]`, each with `color-scheme`.
- If the project's tokens are only hex values in components, extract them into semantic tokens first; do not ship a dark theme by overriding component selectors one by one.
- Samurai's `scripts/tokens.py build` already emits both selectors, `.dark` for Tailwind and shadcn/ui, and checks contrast for both modes.
