/*
 * Design Samurai - i18n + theme kit: head init (blocking, inline).
 * Put this inline as the FIRST script in <head>, before any stylesheet, so the
 * correct theme is on <html> before first paint (no flash of the wrong theme).
 * ES5 on purpose: it must run everywhere and never throw.
 *
 * Reads:  localStorage "site-theme" (light|dark), "site-lang" (a code listed in data-langs)
 * Writes: <html data-theme="light|dark" data-lang="xx" class="js"> and style.colorScheme
 */
(function () {
  var d = document.documentElement;
  var theme = null;
  var lang = null;
  try {
    theme = window.localStorage.getItem('site-theme');
    lang = window.localStorage.getItem('site-lang');
  } catch (e) {
    /* storage blocked (privacy mode, sandboxed iframe, file:// in some browsers) */
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  d.setAttribute('data-theme', theme);
  d.style.colorScheme = theme;
  var langs = (d.getAttribute('data-langs') || 'th,en').split(',');
  if (lang && langs.indexOf(lang) > -1) d.setAttribute('data-lang', lang);
  d.className += (d.className ? ' ' : '') + 'js';
})();
