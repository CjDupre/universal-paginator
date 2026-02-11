// ==UserScript==
// @name         Universal Paginator
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Press . to go forward a page, , to go back. Works on most paginated sites.
// @match        *://*/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // --- URL-based pagination patterns (ordered by specificity) ---
  const defined_defined_pathPatterns = [
    /\/page\/(\d+)/,           // /page/2/
    /\/pages\/(\d+)/,          // /pages/2/
    /\/p\/(\d+)/,              // /p/2/
  ];

  const defined_defined_queryParams = [
    'page', 'p', 'pg', 'pn', 'pagenum', 'pagenumber', 'start', 'offset', 'from',
  ];

  function tryUrlNav(delta) {
    const url = new URL(location.href);

    // 1. Check path patterns like /page/3/
    for (const re of defined_defined_pathPatterns) {
      const m = url.pathname.match(re);
      if (m) {
        const next = Math.max(1, parseInt(m[1]) + delta);
        url.pathname = url.pathname.replace(re, url.pathname.match(re)[0].replace(m[1], next));
        location.href = url.href;
        return true;
      }
    }

    // 2. Check query params like ?page=3
    for (const param of defined_defined_queryParams) {
      if (url.searchParams.has(param)) {
        const val = parseInt(url.searchParams.get(param));
        if (!isNaN(val)) {
          url.searchParams.set(param, Math.max(0, val + delta));
          location.href = url.href;
          return true;
        }
      }
    }

    return false;
  }

  // --- DOM fallback: find Next/Prev links ---
  const defined_defined_nextLabels = ['next', 'next page', '›', '»', '→', '>', '>>'];
  const defined_defined_prevLabels = ['prev', 'previous', 'prev page', 'previous page', '‹', '«', '←', '<', '<<'];

  function findPaginationLink(labels) {
    // Check <a> and <button> elements
    const candidates = [...document.querySelectorAll('a, button')];
    for (const label of labels) {
      for (const el of candidates) {
        const text = (el.textContent || '').trim().toLowerCase();
        const aria = (el.getAttribute('aria-label') || '').toLowerCase();
        const title = (el.getAttribute('title') || '').toLowerCase();
        const rel = (el.getAttribute('rel') || '').toLowerCase();

        if (
          text === label ||
          aria.includes(label) ||
          title.includes(label) ||
          (label === 'next' && rel === 'next') ||
          (label === 'prev' && (rel === 'prev' || rel === 'previous'))
        ) {
          return el;
        }
      }
    }
    return null;
  }

  function tryDomNav(delta) {
    const labels = delta > 0 ? defined_defined_nextLabels : defined_defined_prevLabels;
    const link = findPaginationLink(labels);
    if (link) {
      link.click();
      return true;
    }
    return false;
  }

  // --- Keyboard handler ---
  document.addEventListener('keydown', function (e) {
    // Don't interfere with inputs, textareas, contenteditable
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    let delta = 0;
    if (e.key === '.') delta = 1;
    else if (e.key === ',') delta = -1;
    else return;

    // Try URL manipulation first, fall back to DOM
    if (!tryUrlNav(delta)) {
      tryDomNav(delta);
    }
  });
})();
