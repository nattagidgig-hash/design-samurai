/*
 * Design Samurai - i18n + theme kit: acceptance tests (Playwright Test).
 *
 *   PREFS_URL=http://localhost:4321/ npx playwright test prefs.spec.ts
 *   PREFS_URL=file:///abs/path/dist/index.html npx playwright test prefs.spec.ts   (single-file export)
 *
 * Covers the brief: 4 states (TH/EN x Light/Dark) at 6 widths, persistence, prefers-color-scheme,
 * blocked storage, JavaScript off, form values kept, independence of language and theme,
 * translated aria labels, no key or missing translation on screen, no overflow, no console errors.
 * Adapt FORM_FIELD and the error trigger to the project; keep every other assertion.
 */
import { test, expect, type Page, type ConsoleMessage } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

const URL = process.env.PREFS_URL ?? pathToFileURL(join(__dirname, 'demo', 'dist', 'index.html')).href;
const LANGS = ['th', 'en'] as const;
const THEMES = ['light', 'dark'] as const;
const WIDTHS = [320, 375, 390, 768, 1024, 1440];
const FORM_FIELD = '#name';
const KEY_LIKE = /^[a-z][a-zA-Z0-9]*(\.[a-zA-Z0-9_-]+)+$/;
/* Thai letters and marks, not the baht sign (U+0E3F): prices keep their currency in every language. */
const THAI = /[\u0E01-\u0E3A\u0E40-\u0E5B]/;

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m: ConsoleMessage) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

async function seed(page: Page, prefs: { lang?: string; theme?: string }) {
  await page.addInitScript((p) => {
    try {
      if (!sessionStorage.getItem('__seeded')) {
        if (p.lang) localStorage.setItem('site-lang', p.lang);
        if (p.theme) localStorage.setItem('site-theme', p.theme);
        sessionStorage.setItem('__seeded', '1');
      }
    } catch { /* storage blocked */ }
  }, prefs);
}

/* Visible text nodes that look like a dictionary key ("hero.title") mean a missing translation. */
async function keyLikeText(page: Page) {
  return page.evaluate((src) => {
    const re = new RegExp(src);
    const out: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const s = (n.textContent || '').trim();
      if (s && re.test(s)) out.push(s);
    }
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      (el.getAttribute('data-i18n-attr') || '').split(';').forEach((pair) => {
        const name = pair.split(':')[0].trim();
        const v = el.getAttribute(name) || '';
        if (!v || re.test(v)) out.push(`${name}="${v}"`);
      });
    });
    return out;
  }, KEY_LIKE.source);
}

for (const lang of LANGS) {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      test(`${lang.toUpperCase()} + ${theme} @ ${width}px`, async ({ page }) => {
        const errors = trackErrors(page);
        await page.setViewportSize({ width, height: 800 });
        await seed(page, { lang, theme });
        await page.goto(URL);

        const html = page.locator('html');
        await expect(html).toHaveAttribute('lang', lang);
        await expect(html).toHaveAttribute('data-theme', theme);
        await expect(page.locator(`[data-lang-option="${lang}"]`).first()).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('[data-theme-toggle]').first()).toHaveAttribute('aria-pressed', String(theme === 'dark'));

        expect(await keyLikeText(page), 'keys or empty translated attributes on screen').toEqual([]);
        expect(await page.evaluate(() => (window as any).SitePrefs.missing), 'missing translations').toEqual([]);
        if (lang === 'en') {
          const thai = await page.evaluate((src) => new RegExp(src).test(document.body.innerText), THAI.source);
          expect(thai, 'Thai text left on the English page').toBe(false);
        }

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

        for (const sel of ['[data-lang-option="th"]', '[data-lang-option="en"]', '[data-theme-toggle]']) {
          const box = await page.locator(sel).first().boundingBox();
          expect(box, `${sel} visible`).not.toBeNull();
          expect(box!.width, `${sel} width`).toBeGreaterThanOrEqual(44);
          expect(box!.height, `${sel} height`).toBeGreaterThanOrEqual(44);
        }

        if (process.env.PREFS_SCREENSHOTS) {
          await page.screenshot({ path: `test-results/shots/${lang}-${theme}-${width}.png`, fullPage: true });
        }
        expect(errors, 'console errors').toEqual([]);
      });
    }
  }
}

test('defaults to Thai and follows prefers-color-scheme on first visit', async ({ browser }) => {
  for (const scheme of ['light', 'dark'] as const) {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(URL);
    await expect(page.locator('html')).toHaveAttribute('lang', 'th');
    await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
    await ctx.close();
  }
});

test('a chosen theme beats the OS setting and survives reload', async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: 'dark' });
  const page = await ctx.newPage();
  await page.goto(URL);
  await page.locator('[data-theme-toggle]').first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await ctx.close();
});

test('language switches without reload, persists, and updates title, meta and aria labels', async ({ page }) => {
  await page.goto(URL);
  const thTitle = await page.title();
  const marker = await page.evaluate(() => ((window as any).__noReload = true));
  await page.locator('[data-lang-option="en"]').first().click();
  expect(await page.evaluate(() => (window as any).__noReload)).toBe(marker);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(await page.title()).not.toBe(thTitle);
  const desc = await page.locator('meta[name="description"]').getAttribute('content');
  expect(desc && THAI.test(desc)).toBe(false);
  const label = await page.locator('[data-theme-toggle]').first().getAttribute('aria-label');
  expect(label && THAI.test(label)).toBe(false);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('language and theme are independent, and switching keeps form values', async ({ page }) => {
  await page.goto(URL);
  await page.fill(FORM_FIELD, 'Somchai');
  await page.locator('[data-theme-toggle]').first().click();
  const theme = await page.getAttribute('html', 'data-theme');
  await page.locator('[data-lang-option="en"]').first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme!);
  await page.locator('[data-theme-toggle]').first().click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator(FORM_FIELD)).toHaveValue('Somchai');
});

test('messages created by JavaScript re-translate on switch', async ({ page }) => {
  await page.goto(URL);
  await page.locator('form button[type="submit"]').click();
  const error = page.locator('#name-error');
  const th = await error.textContent();
  expect(th && THAI.test(th)).toBe(true);
  await page.locator('[data-lang-option="en"]').first().click();
  const en = await error.textContent();
  expect(en).toBeTruthy();
  expect(THAI.test(en!)).toBe(false);
});

test('works when storage is blocked', async ({ page }) => {
  const errors = trackErrors(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
  });
  await page.goto(URL);
  await expect(page.locator('html')).toHaveAttribute('lang', 'th');
  await page.locator('[data-lang-option="en"]').first().click();
  await page.locator('[data-theme-toggle]').first().click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(errors).toEqual([]);
});

test('reads in Thai with JavaScript off, and hides controls that cannot work', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(URL);
  await expect(page.locator('html')).toHaveAttribute('lang', 'th');
  const h1 = await page.locator('h1').textContent();
  expect(h1 && THAI.test(h1)).toBe(true);
  await expect(page.locator('[data-prefs]').first()).toBeHidden();
  await ctx.close();
});

test('controls work from the keyboard', async ({ page }) => {
  await page.goto(URL);
  const en = page.locator('[data-lang-option="en"]').first();
  await en.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const toggle = page.locator('[data-theme-toggle]').first();
  await toggle.focus();
  const before = await page.getAttribute('html', 'data-theme');
  await page.keyboard.press('Space');
  expect(await page.getAttribute('html', 'data-theme')).not.toBe(before);
  const outline = await toggle.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});

test('a saved language shows its final state on load, without animating from the build-time state', async ({ page }) => {
  await seed(page, { lang: 'en' });
  await page.goto(URL);
  const [th, en] = await page.evaluate(() => ['th', 'en'].map((l) => {
    const el = document.querySelector(`[data-lang-option="${l}"]`)!;
    return getComputedStyle(el).backgroundColor;
  }));
  expect(th, 'TH background right after load').toBe('rgba(0, 0, 0, 0)');
  expect(en, 'EN background right after load').not.toBe('rgba(0, 0, 0, 0)');
});

test('no element uses filter: invert() for dark mode', async ({ page }) => {
  await seed(page, { theme: 'dark' });
  await page.goto(URL);
  const inverted = await page.evaluate(() =>
    [...document.querySelectorAll('*')].filter((el) => /invert\(/.test(getComputedStyle(el).filter)).length);
  expect(inverted).toBe(0);
});
