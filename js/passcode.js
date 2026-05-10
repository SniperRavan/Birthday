/* ============================================================
   passcode.js — Keypad input & passcode state logic
   Tracks the '2003' sequence; on success reveals NEXT button.
   ============================================================ */

import { tryPlayAudio } from './main.js';

/* ---- Config ------------------------------------------------ */
const CORRECT_CODE = '2003';
const MAX_LENGTH   = 4;

/* ---- State ------------------------------------------------- */
let inputBuffer = '';  // accumulates digits as user taps

/* ---- DOM refs --------------------------------------------- */
const boxes   = [0, 1, 2, 3].map(i => document.getElementById('box' + i));
const nextBtn = document.getElementById('next-btn-1');

/* ============================================================
   RENDER: update the 4 visual boxes to match inputBuffer
   ============================================================ */
function renderDisplay() {
  boxes.forEach((box, i) => {
    // Clear previous state classes
    box.classList.remove('filled', 'success', 'error');

    if (i < inputBuffer.length) {
      box.textContent = '•';
      box.classList.add('filled');
    } else {
      box.textContent = '';
    }
  });
}

/* ============================================================
   SUCCESS: code matched — reveal NEXT button with animation
   ============================================================ */
function handleSuccess() {
  boxes.forEach((box, i) => {
    setTimeout(() => {
      box.classList.remove('filled');
      box.classList.add('success');
      box.style.background = 'var(--color-pink)';
    }, i * 80);
  });

  // Reveal the next button
  if (nextBtn) {
    nextBtn.classList.remove('invisible');
    nextBtn.classList.add('visible-el');
  }
}

/* ============================================================
   ERROR: wrong code — flash red, shake, then clear
   ============================================================ */
function handleError() {
  boxes.forEach(box => {
    box.classList.add('error');
    box.style.background = 'var(--color-red)';
  });

  setTimeout(() => {
    clearInput();
    // Reset next button in case it was visible (shouldn't be, but safe)
    if (nextBtn) {
      nextBtn.classList.add('invisible');
      nextBtn.classList.remove('visible-el');
    }
  }, 620);
}

/* ============================================================
   CLEAR: reset buffer and display
   ============================================================ */
function clearInput() {
  inputBuffer = '';
  boxes.forEach(box => {
    box.textContent = '';
    box.classList.remove('filled', 'success', 'error');
    box.style.background = '';
  });
}

/* ============================================================
   KEY PRESS: handle a single keypad button tap
   ============================================================ */
function handleKey(key) {
  // First interaction → start audio
  tryPlayAudio();

  // Special keys: clear the buffer
  if (key === '*' || key === '#') {
    clearInput();
    return;
  }

  // Ignore if already full
  if (inputBuffer.length >= MAX_LENGTH) return;

  // Append digit
  inputBuffer += key;
  renderDisplay();

  // Check once we have 4 digits
  if (inputBuffer.length === MAX_LENGTH) {
    if (inputBuffer === CORRECT_CODE) {
      handleSuccess();
    } else {
      handleError();
    }
  }
}

/* ============================================================
   INIT: bind all keypad buttons
   ============================================================ */
export function initPasscode() {
  document.querySelectorAll('.key-btn').forEach(btn => {
    btn.addEventListener('click', () => handleKey(btn.dataset.key));
  });
}
