/* ============================================================
   router.js — Hash-based SPA routing
   Listens for hashchange, toggles .active on sections,
   and fires per-page init hooks.
   ============================================================ */

import { initConfetti }  from './interactions.js';
import { resetCakeState } from './interactions.js';

/**
 * All valid page IDs mapped to optional init functions
 * that run every time that page becomes active.
 */
const PAGE_HOOKS = {
  '#page-1': null,
  '#page-2': initConfetti,
  '#page-3': null,
  '#page-4': null,
  '#page-5': null,
  '#page-6': resetCakeState,
  '#page-7': null,
};

/**
 * Show the section that matches `hash`, hide all others.
 * Falls back to #page-1 if hash is unknown.
 *
 * @param {string} hash - e.g. '#page-2'
 */
function showPage(hash) {
  const validHash = PAGE_HOOKS.hasOwnProperty(hash) ? hash : '#page-1';

  // Hide every section
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });

  // Activate target
  const target = document.querySelector(validHash);
  if (!target) return;

  target.classList.add('active');

  // Scroll to top on each navigation
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Fire the page's init hook if it has one
  const hook = PAGE_HOOKS[validHash];
  if (typeof hook === 'function') hook();
}

/**
 * React to browser back/forward and direct hash edits.
 */
window.addEventListener('hashchange', () => {
  showPage(window.location.hash);
});

/**
 * Bootstrap on first load.
 * Default to #page-1 if no hash present.
 */
window.addEventListener('DOMContentLoaded', () => {
  const initial = window.location.hash || '#page-1';
  // Ensure URL reflects the page
  if (!window.location.hash) {
    history.replaceState(null, '', '#page-1');
  }
  showPage(initial);
});
