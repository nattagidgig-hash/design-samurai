/*
 * Design Samurai - i18n + theme kit: runtime. Vanilla JS, no dependencies, works offline and from file://.
 *
 * Load as a classic script at the end of <body> (or with `defer`). Needs, somewhere in the page:
 *   a script element of type "application/json" with id "i18n-dict" holding {"th":{...},"en":{...}}
 * The HTML is rendered in the default language at build time, so the page reads correctly without JavaScript.
 *
 * Markup contract
 *   data-i18n="hero.title"                         -> textContent (element must have no child elements)
 *   data-i18n-vars='{"n":3}'                       -> values for {n} placeholders
 *   data-i18n-attr="placeholder:form.name.ph;aria-label:nav.open"  -> attributes (alt, title, content, ...)
 *   data-lang-option="en"                          -> button that switches language (gets aria-pressed)
 *   data-theme-toggle                              -> button that toggles light/dark (gets aria-pressed)
 *   <meta name="theme-color" data-theme-color-var="--ds-color-bg">  -> kept in sync with the theme
 *
 * API: window.SitePrefs = { t, apply, setLang, setTheme, toggleTheme, lang, theme, languages, missing }
 * Event: document "prefs:change" with detail { lang, theme, changed: "lang" | "theme" }
 */
(function () {
  'use strict';

  /* Loaded again after a client-side page swap (Astro ClientRouter, Turbo, htmx boost): re-sync, do not re-bind. */
  if (window.SitePrefs && window.SitePrefs.refresh) {
    window.SitePrefs.refresh();
    return;
  }

  var KEYS = { lang: 'site-lang', theme: 'site-theme' };
  var root = document.documentElement;

  var store = {
    get: function (k) {
      try { return window.localStorage.getItem(k); } catch (e) { return null; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; }
    }
  };

  var dicts = {};
  var dictEl = document.getElementById('i18n-dict');
  try { dicts = JSON.parse(dictEl ? dictEl.textContent : '{}') || {}; } catch (e) { dicts = {}; }

  var DEFAULT = root.getAttribute('data-default-lang') || 'th';
  var LANGS = Object.keys(dicts);
  if (LANGS.indexOf(DEFAULT) < 0) LANGS.unshift(DEFAULT);
  var RENDERED = root.getAttribute('lang') || DEFAULT;
  var missing = [];

  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i]); }

  function lookup(lang, key) {
    var v = dicts[lang];
    var parts = key.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (v == null || typeof v !== 'object') return undefined;
      v = v[parts[i]];
    }
    return typeof v === 'string' ? v : undefined;
  }

  /* Never returns the key itself: falls back to the default language, then to "". */
  function t(key, vars, lang) {
    lang = lang || state.lang;
    var s = lookup(lang, key);
    if (s === undefined) {
      if (missing.indexOf(lang + ':' + key) < 0) missing.push(lang + ':' + key);
      s = lookup(DEFAULT, key);
    }
    if (s === undefined) s = '';
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, name) {
        return vars[name] != null ? String(vars[name]) : m;
      });
    }
    return s;
  }

  function parseVars(el) {
    var raw = el.getAttribute('data-i18n-vars');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function select(scope, sel) {
    var out = [];
    if (scope.matches && scope.matches(sel)) out.push(scope);
    each(scope.querySelectorAll(sel), function (el) { out.push(el); });
    return out;
  }

  function apply(scope) {
    scope = scope || document;
    each(select(scope, '[data-i18n]'), function (el) {
      var text = t(el.getAttribute('data-i18n'), parseVars(el));
      if (el.textContent !== text) el.textContent = text;
    });
    each(select(scope, '[data-i18n-attr]'), function (el) {
      var vars = parseVars(el);
      each(el.getAttribute('data-i18n-attr').split(';'), function (pair) {
        var i = pair.indexOf(':');
        if (i < 1) return;
        el.setAttribute(pair.slice(0, i).trim(), t(pair.slice(i + 1).trim(), vars));
      });
    });
  }

  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function systemTheme() { return mq && mq.matches ? 'dark' : 'light'; }

  var storedTheme = store.get(KEYS.theme);
  var storedLang = store.get(KEYS.lang);
  var state = {
    lang: LANGS.indexOf(storedLang) > -1 ? storedLang
      : (LANGS.indexOf(root.getAttribute('data-lang')) > -1 ? root.getAttribute('data-lang') : RENDERED),
    theme: storedTheme === 'dark' || storedTheme === 'light' ? storedTheme
      : (root.getAttribute('data-theme') || systemTheme()),
    explicitTheme: storedTheme === 'dark' || storedTheme === 'light'
  };

  function syncControls() {
    each(document.querySelectorAll('[data-lang-option]'), function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-option') === state.lang));
    });
    each(document.querySelectorAll('[data-theme-toggle]'), function (btn) {
      btn.setAttribute('aria-pressed', String(state.theme === 'dark'));
    });
  }

  function syncMetaThemeColor() {
    each(document.querySelectorAll('meta[name="theme-color"][data-theme-color-var]'), function (meta) {
      var v = getComputedStyle(root).getPropertyValue(meta.getAttribute('data-theme-color-var')).trim();
      if (v) meta.setAttribute('content', v);
    });
  }

  function emit(changed) {
    var detail = { lang: state.lang, theme: state.theme, changed: changed };
    var ev;
    try { ev = new CustomEvent('prefs:change', { detail: detail }); } catch (e) {
      ev = document.createEvent('CustomEvent');
      ev.initCustomEvent('prefs:change', false, false, detail);
    }
    document.dispatchEvent(ev);
  }

  function setLang(lang, persist) {
    if (LANGS.indexOf(lang) < 0) lang = DEFAULT;
    state.lang = lang;
    root.setAttribute('lang', lang);
    root.setAttribute('data-lang', lang);
    apply(document);
    syncControls();
    if (persist !== false) store.set(KEYS.lang, lang);
    emit('lang');
  }

  function setTheme(theme, persist) {
    if (theme !== 'light' && theme !== 'dark') theme = systemTheme();
    state.theme = theme;
    /* Switch every color in one frame: no staggered transitions, nothing to reduce for reduced motion. */
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    syncMetaThemeColor();
    void root.offsetWidth;
    (window.requestAnimationFrame || setTimeout)(function () { root.classList.remove('theme-switching'); });
    if (persist !== false) {
      state.explicitTheme = true;
      store.set(KEYS.theme, theme);
    }
    syncControls();
    emit('theme');
  }

  function toggleTheme() { setTheme(state.theme === 'dark' ? 'light' : 'dark'); }

  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    var langBtn = target.closest('[data-lang-option]');
    if (langBtn) {
      e.preventDefault();
      if (langBtn.getAttribute('data-lang-option') !== state.lang) setLang(langBtn.getAttribute('data-lang-option'));
      return;
    }
    if (target.closest('[data-theme-toggle]')) {
      e.preventDefault();
      toggleTheme();
    }
  });

  /* Follow the OS setting live until the user picks a theme. */
  if (mq) {
    var onSystem = function () { if (!state.explicitTheme) setTheme(systemTheme(), false); };
    if (mq.addEventListener) mq.addEventListener('change', onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  }

  /* Other tabs. */
  window.addEventListener('storage', function (e) {
    if (e.key === KEYS.lang && e.newValue && e.newValue !== state.lang) setLang(e.newValue, false);
    if (e.key === KEYS.theme && (e.newValue === 'light' || e.newValue === 'dark') && e.newValue !== state.theme) {
      state.explicitTheme = true;
      setTheme(e.newValue, false);
    }
  });

  /* First sync happens with transitions off, so controls do not animate from the build-time state on load. */
  root.classList.add('theme-switching');
  root.setAttribute('data-theme', state.theme);
  root.style.colorScheme = state.theme;
  syncMetaThemeColor();
  if (state.lang !== RENDERED) {
    setLang(state.lang, false);
  } else {
    root.setAttribute('data-lang', state.lang);
    syncControls();
  }
  void root.offsetWidth;
  (window.requestAnimationFrame || setTimeout)(function () { root.classList.remove('theme-switching'); });

  window.SitePrefs = {
    t: t,
    apply: apply,
    setLang: setLang,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    refresh: function () {
      root.setAttribute('data-theme', state.theme);
      root.style.colorScheme = state.theme;
      syncMetaThemeColor();
      if ((root.getAttribute('lang') || DEFAULT) !== state.lang) setLang(state.lang, false);
      else syncControls();
    },
    get lang() { return state.lang; },
    get theme() { return state.theme; },
    languages: LANGS.slice(),
    missing: missing
  };
})();
