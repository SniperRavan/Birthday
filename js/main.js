/* ============================================================
   main.js — App entry point
   Ties all modules together and initializes the application.
   ============================================================ */

import { initPasscode }               from './passcode.js';
import { initTrick, initCake }        from './interactions.js';
// router.js self-initializes via its own DOMContentLoaded listener
import './router.js';

/* ============================================================
   AUDIO — Background music
   Browser blocks autoplay until user interaction.
   tryPlayAudio() is called by passcode.js on first keypress.
   ============================================================ */
const bgMusic     = document.getElementById('bg-music');
let audioStarted  = false;

/**
 * Attempt to play background music.
 * Safe to call multiple times — only fires once.
 * Exported so passcode.js can call it on first key tap.
 */
export function tryPlayAudio() {
  if (audioStarted) return;
  audioStarted = true;
  if (!bgMusic) return;

  bgMusic.volume = 0.4;
  bgMusic.play().catch(() => {
    // Autoplay blocked — silently fail;
    // next user gesture will retry via the 'resume' listener below
    audioStarted = false;
  });
}

/**
 * Fallback: if audio wasn't started by the keypad,
 * resume on any click anywhere in the document.
 */
document.addEventListener('click', tryPlayAudio, { once: true });

/* ============================================================
   MODULE INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initPasscode();   // bind keypad buttons (passcode.js)
  initTrick();      // bind YES/NO/TRY-AGAIN buttons (interactions.js)
  initCake();       // bind BLOW button (interactions.js)
});
