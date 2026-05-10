/* ============================================================
   interactions.js — DOM interaction logic
   • Page 2: confetti generator
   • Page 3: YES/NO trick + reset
   • Page 6: "BLOW" cake candles
   ============================================================ */

/* ============================================================
   PAGE 2 — Confetti
   ============================================================ */

const CONFETTI_EMOJIS = ['🎉', '🎊', '✨', '🌸', '💕', '⭐', '🎈', '🌟'];
const CONFETTI_COUNT  = 28;

/**
 * Populate the confetti container with animated emoji pieces.
 * Called by router every time #page-2 activates.
 */
export function initConfetti() {
  const container = document.getElementById('confetti');
  if (!container) return;

  // Clear existing pieces (in case user navigates back)
  container.innerHTML = '';

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const el       = document.createElement('div');
    el.className   = 'confetti-item';
    el.textContent = CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)];

    el.style.cssText = [
      `left: ${Math.random() * 100}%`,
      `animation-duration: ${3 + Math.random() * 4}s`,
      `animation-delay: ${Math.random() * 5}s`,
      `font-size: ${12 + Math.random() * 14}px`,
    ].join('; ');

    container.appendChild(el);
  }
}

/* ============================================================
   PAGE 3 — Trick: YES / NO state machine
   ============================================================ */

/** Track whether we're in default or angry state */
let trickIsDefault = true;

/* DOM refs */
const page3       = document.getElementById('page-3');
const trickHeading = document.getElementById('trick-heading');
const trickGraphic = document.getElementById('trick-graphic');
const angryGraphic = document.getElementById('angry-graphic');
const yesnoBtns    = document.getElementById('yesno-btns');
const tryAgainWrap = document.getElementById('try-again-wrap');

/**
 * Handle NO click:
 * — do NOT change hash
 * — swap heading, graphic, and buttons to angry state
 */
export function handleNo() {
  if (!trickIsDefault) return;  // already angry, ignore
  trickIsDefault = false;

  // Background
  page3?.classList.add('state-angry');

  // Heading
  if (trickHeading) {
    trickHeading.textContent = 'HOW DARE YOU! 😡';
    trickHeading.classList.add('angry-text');
  }

  // Swap graphic
  trickGraphic?.classList.add('hidden');
  angryGraphic?.classList.remove('hidden');

  // Swap buttons
  yesnoBtns?.classList.add('hidden');
  tryAgainWrap?.classList.remove('hidden');
}

/**
 * Reset trick state back to default "Are you ready?" view.
 * Called by TRY AGAIN button.
 */
export function resetTrick() {
  trickIsDefault = true;

  page3?.classList.remove('state-angry');

  if (trickHeading) {
    trickHeading.textContent = 'Are you ready for surprise? 🎁';
    trickHeading.classList.remove('angry-text');
  }

  angryGraphic?.classList.add('hidden');
  trickGraphic?.classList.remove('hidden');

  tryAgainWrap?.classList.add('hidden');
  yesnoBtns?.classList.remove('hidden');
}

/* Bind trick buttons once DOM is ready */
export function initTrick() {
  const noBtn       = document.getElementById('no-btn');
  const tryAgainBtn = document.getElementById('try-again-btn');

  noBtn?.addEventListener('click',       handleNo);
  tryAgainBtn?.addEventListener('click', resetTrick);
}

/* ============================================================
   PAGE 6 — Cake: BLOW button logic
   ============================================================ */

/* DOM refs */
const wishHeading   = document.getElementById('wish-heading');
const birthdayWish  = document.getElementById('birthday-wish');
const cakeLit       = document.getElementById('cake-lit');
const cakeUnlit     = document.getElementById('cake-unlit');
const blowBtn       = document.getElementById('blow-btn');
const backBtn6      = document.getElementById('back-btn-6');

/**
 * Blow the candles:
 * 1. Swap lit → unlit cake SVG
 * 2. Fade out "Make a wish"
 * 3. Fade in birthday message
 * 4. Swap BLOW → BACK button
 */
export function blowCandles() {
  // Swap cake
  cakeLit?.classList.add('hidden');
  cakeUnlit?.classList.remove('hidden');

  // Fade out heading
  if (wishHeading) wishHeading.style.opacity = '0';

  // Fade in wish text after a short delay
  setTimeout(() => {
    birthdayWish?.classList.add('visible');
  }, 500);

  // Swap buttons
  blowBtn?.classList.add('hidden');
  if (backBtn6) {
    backBtn6.classList.remove('invisible');
    backBtn6.classList.add('visible-el');
  }
}

/**
 * Reset cake page to its initial state.
 * Called by router every time #page-6 activates.
 */
export function resetCakeState() {
  cakeLit?.classList.remove('hidden');
  cakeUnlit?.classList.add('hidden');

  if (wishHeading)  wishHeading.style.opacity  = '1';
  birthdayWish?.classList.remove('visible');

  blowBtn?.classList.remove('hidden');
  if (backBtn6) {
    backBtn6.classList.add('invisible');
    backBtn6.classList.remove('visible-el');
  }
}

/* Bind cake button once DOM is ready */
export function initCake() {
  blowBtn?.addEventListener('click', blowCandles);
}
