# 🎁 Birthday Surprise App

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,svg,linux,bash,git,github,neovim&theme=dark&perline=14" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Type-SPA-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Stack-Vanilla%20JS-yellow?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Routing-Hash%20Based-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" />
  <img src="https://img.shields.io/github/last-commit/SniperRavan/birthday-surprise?style=for-the-badge" />
</p>

<p align="center">
  A handcrafted, fully interactive digital puzzle box and romantic birthday greeting card — built with zero frameworks, zero dependencies, and a whole lot of love.
</p>

---

## 📖 What is this?

**Birthday Surprise App** is a custom-coded, interactive digital experience designed as a personalized puzzle box and greeting card. It is not a template — every pixel, every SVG, every interaction was handcrafted specifically for **Suji**.

The app functions as a **multi-screen Single Page Application (SPA)** driven purely by URL hash routing (`#page-1`, `#page-2`, ... `#page-7`). The visitor must:

1. **Unlock** the app by entering the correct 4-digit passcode (`2003`) on a circular keypad
2. **Navigate** through a birthday greeting, a trick question with a DOM bait-and-switch, and a gift selection screen
3. **Interact** with a blowable birthday cake, overlapping photo memories, and a handwritten love letter scrapbook

There is no backend, no database, no build tool, and no framework. The entire experience is delivered from a single `index.html` file referencing modular CSS and ES Module JavaScript files — making it trivially hostable on any static file server, GitHub Pages, or Render.

---

## 📸 Screenshots

|                                         Login Screen                                          |                                  Happy Birthday Greeting                                   |
| :-------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: |
| ![Login Screen](https://via.placeholder.com/400x250.png?text=Login+%E2%80%94+Passcode+Keypad) | ![Birthday Greeting](https://via.placeholder.com/400x250.png?text=Happy+Birthday+Greeting) |

|                                           Trick Question                                            |                               Scrapbook Love Letter                                |
| :-------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------: |
| ![Trick Question](https://via.placeholder.com/400x250.png?text=Trick+Question+%E2%80%94+YES+%2F+NO) | ![Love Letter](https://via.placeholder.com/400x250.png?text=Scrapbook+Love+Letter) |

---

## ✨ Features

- **🔀 Hash-Based SPA Routing** — Seven distinct screens (`#page-1` through `#page-7`) managed entirely via `window.addEventListener('hashchange')`. No page reloads, no frameworks. The router lives in `js/router.js` and fires per-page init hooks on every navigation.

- **🔐 Passcode Authentication** — A functional 3×4 circular keypad on Screen 1 tracks digit-by-digit input state. Entering the correct sequence `2003` triggers a success animation and fades in the NEXT button. Wrong entries flash red, shake, and auto-clear via `js/passcode.js`.

- **🎭 Interactive DOM Trick Logic** — On Screen 3, clicking **NO** does not change the route. Instead, `js/interactions.js` surgically mutates the DOM: the heading turns red, the gentle bear SVG is swapped for an angry chainsaw-wielding rabbit, and the YES/NO buttons are replaced by a TRY AGAIN reset. All reversible, all stateful.

- **🎂 Blowable Birthday Cake** — Screen 6 features a two-tier SVG birthday cake with five lit candles. Clicking **BLOW** swaps the lit SVG for an unlit version with animated smoke wisps, fades out the "Make a wish" heading, and fades in a "happy birthday / my love" message.

- **🎁 Three-Path Gift Selection** — Screen 4 presents three floating 3D gift boxes (CSS `@keyframes float`), each routing to a different experience: a lipstick-kiss memory wall, the interactive cake, or the scrapbook love letter.

- **💌 Scrapbook Love Letter** — Screen 7 is a CSS-layered digital scrapbook: a large open envelope SVG at the back, a ruled notebook paper sheet in the middle (via `repeating-linear-gradient`), and scattered polaroid frames, SVG tape strips, a heart sticker, and a LOVE badge on top — all absolutely positioned and rotated.

- **🖼️ 100% Custom Inline SVGs** — All characters (white bear, brown bear, chick, kiss bear, angry rabbit), items (gift box, lit/unlit cake, open envelope), and UI elements (ribbon pins, tape pieces, heart sticker, love badge, custom heart cursor, kiss-mark tile pattern) are hand-drawn SVGs. Zero stock assets.

- **🎵 Autoplay-Safe Background Audio** — `bg-music.mp3` is initialized on the user's first keypad interaction, bypassing browser autoplay restrictions. The audio element is hidden; play logic lives in `js/main.js` and is exported to `js/passcode.js`.

- **📱 Mobile-First Responsive** — CSS media queries in `css/layout.css` reflow the login screen to a vertical stack and scale all SVGs, text, and photo grids for narrow viewports.

- **♿ Accessible Markup** — All interactive sections carry `aria-label` attributes. Decorative SVGs are marked `aria-hidden="true"`. The birthday wish region uses `aria-live="polite"` for screen reader announcements.

---

## 🗂️ Folder Structure

```
birthday-surprise/
│
├── index.html                    # SPA shell — all 7 <section> screens
│
├── css/
│   ├── main.css                  # CSS variables, reset, global buttons, utilities
│   ├── layout.css                # Flexbox/Grid layout for all 7 screens + responsive
│   └── animations.css            # All @keyframes: float, shake, fadeIn, smokeRise, etc.
│
├── js/
│   ├── main.js                   # Entry point — audio init, imports, DOMContentLoaded
│   ├── router.js                 # hashchange listener, page switching, init hooks
│   ├── passcode.js               # Keypad state machine for '2003' sequence
│   └── interactions.js           # Confetti, YES/NO trick, cake blow, state resets
│
└── assets/
    ├── audio/
    │   └── bg-music.mp3          # "Can't Help Falling in Love" — add your file here
    │
    ├── images/
    │   ├── login-photo.jpg       # Polaroid on Screen 1
    │   ├── extreme-crops/
    │   │   ├── crop-1.jpg        # Close-up photo #1 for "I Miss Us" screen
    │   │   ├── crop-2.jpg        # Close-up photo #2
    │   │   └── crop-3.jpg        # Close-up photo #3
    │   └── scrapbook/
    │       ├── polaroid-1.jpg    # Small scattered photo for Love Letter scrapbook
    │       └── polaroid-2.jpg    # Small scattered photo for Love Letter scrapbook
    │
    └── svgs/
        ├── characters/
        │   ├── login-bear.svg    # White bear with bow tie — Screen 1
        │   ├── party-friends.svg # Brown bear + white bear + chick around cake — Screen 2
        │   ├── kiss-bear.svg     # Bear blowing floating hearts — Screen 3 default
        │   └── angry-rabbit.svg  # Rabbit with chainsaw — Screen 3 trick state
        │
        ├── items/
        │   ├── gift-box.svg      # 3D isometric blue gift box — used ×3 on Screen 4
        │   ├── cake-lit.svg      # Two-tier cake with 5 lit candles — Screen 6
        │   ├── cake-unlit.svg    # Same cake, blown out + smoke wisps — Screen 6
        │   └── open-envelope.svg # Large open blue envelope — Screen 7 base layer
        │
        └── ui-elements/
            ├── custom-cursor.svg # Pink heart mouse cursor
            ├── ribbon-corner.svg # Blue ribbon pin for polaroid corners — Screen 1
            ├── blue-heart.svg    # Heart sticker — Screen 7 scrapbook
            ├── love-sticker.svg  # Pill-shaped "LOVE ♡" badge — Screen 7
            ├── tape-piece.svg    # Semi-transparent scotch tape — Screen 7
            └── kiss-pattern.svg  # Tiled lipstick kiss marks — Screen 5 background
```

---

## 🚀 Local Setup & Installation

### Prerequisites

You need one of the following to serve the project locally (a static file server is required — `file://` URLs block ES Modules and audio):

| Tool    | Version | Check                 |
| ------- | ------- | --------------------- |
| Node.js | ≥ 14.x  | `node -v`             |
| Python  | ≥ 3.x   | `python --version`    |
| VS Code | any     | Live Server extension |

---

### 1. Clone the Repository

```bash
git clone https://github.com/SniperRavan/birthday-surprise.git
cd birthday-surprise
```

### 2. Add Your Personal Assets

Before running, drop in your files:

```
assets/audio/bg-music.mp3          ← your background music
assets/images/login-photo.jpg       ← polaroid photo for Screen 1
assets/images/extreme-crops/        ← 3 close-up photos for Screen 5
assets/images/scrapbook/            ← 2 small photos for Screen 7
```

> All image slots have emoji fallbacks built in — the app will not break if files are missing.

### 3. Start the Local Development Server

**Option A — Node.js (recommended):**

```bash
npx serve .
```

**Option B — Python:**

```bash
python -m http.server 8080
```

**Option C — VS Code:**
Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `index.html` → **Open with Live Server**.

### 4. Open in Browser

```
http://localhost:3000       # npx serve default
http://localhost:8080       # python http.server
```

Navigate to `http://localhost:3000` (or whichever port your server uses) and enter passcode **`2003`** to begin.

---

## 🌐 Deployment

This is a fully static application — no build step, no server-side logic required.

### GitHub Pages

```bash
# 1. Push your code to GitHub
git add .
git commit -m "feat: initial birthday surprise app"
git push origin main

# 2. Enable GitHub Pages
# Go to: Settings → Pages → Source → Deploy from branch → main / (root)
# Your app will be live at:
#   https://SniperRavan.github.io/birthday-surprise/
```

> Make sure all asset paths in `index.html` and CSS are **relative** (they are, by default) so they resolve correctly under the GitHub Pages subdirectory.

### Render (Static Site)

```bash
# 1. Push to GitHub (as above)

# 2. On Render (https://render.com):
#    New → Static Site
#    Connect your GitHub repo: SniperRavan/birthday-surprise
#    Build Command:   (leave blank — no build step)
#    Publish Directory: .   (root of repo)
#    Click "Create Static Site"

# Your app will be live at:
#   https://birthday-surprise.onrender.com
```

### Netlify (Drag & Drop)

```bash
# Zip the project folder and drag it to:
#   https://app.netlify.com/drop
# Live in under 30 seconds.
```

---

## 🎮 App Walkthrough

| Screen      | Hash      | Description                                                                         |
| ----------- | --------- | ----------------------------------------------------------------------------------- |
| Login       | `#page-1` | Polaroid photo, white bear SVG, 3×4 keypad. Enter **2003** to unlock                |
| Birthday    | `#page-2` | "HAPPY BIRTHDAY" in bubbly Fredoka One, animated emoji confetti, party friends SVG  |
| Trick       | `#page-3` | "Are you ready?" — YES routes forward; NO triggers the angry rabbit DOM swap        |
| Gifts       | `#page-4` | Three floating 3D gift boxes routing to three different experiences                 |
| I Miss Us   | `#page-5` | Lipstick kiss background, cutout-text headline, three overlapping polaroids         |
| Make a Wish | `#page-6` | Two-tier cake SVG, BLOW button extinguishes candles and reveals birthday message    |
| Love Letter | `#page-7` | CSS scrapbook — envelope, ruled notebook paper, scattered polaroids, tape, stickers |

---

## 🧰 Tech Stack

| Layer      | Technology                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------- |
| Structure  | HTML5 semantic markup                                                                           |
| Styling    | CSS3 — custom properties, flexbox, grid, `@keyframes`, `clip-path`, `repeating-linear-gradient` |
| Logic      | Vanilla ES Modules (no bundler, no framework)                                                   |
| Routing    | Hash-based SPA via `window.addEventListener('hashchange')`                                      |
| Graphics   | Hand-authored inline SVGs (characters, items, UI elements)                                      |
| Typography | Google Fonts — Fredoka One, Nunito, Caveat                                                      |
| Audio      | HTML5 `<audio>` with interaction-gated autoplay                                                 |
| Hosting    | GitHub Pages / Render / Netlify (any static host)                                               |

---

## 📁 Key Files Reference

| File                 | Responsibility                                                           |
| -------------------- | ------------------------------------------------------------------------ |
| `index.html`         | SPA shell with all 7 `<section>` screens and asset references            |
| `css/main.css`       | Design tokens (`--color-*`, `--font-*`), global reset, button system     |
| `css/layout.css`     | Per-screen flex/grid structures, responsive breakpoints                  |
| `css/animations.css` | All motion: page entry, float, shake, confetti, smoke, heart bob         |
| `js/main.js`         | App bootstrap — audio gate, module imports, `DOMContentLoaded`           |
| `js/router.js`       | Hash router — reads `location.hash`, toggles `.active`, fires init hooks |
| `js/passcode.js`     | 4-digit input buffer, render dots, success/error states, reveal NEXT     |
| `js/interactions.js` | Confetti init, NO-trick state machine, cake blow + reset                 |

---

## 🙏 Acknowledgements

- Fonts by [Google Fonts](https://fonts.google.com/) — Fredoka One, Nunito, Caveat
- Badge icons by [Skill Icons](https://skillicons.dev/)
- Inspired by the Line Friends character universe

---

## 📄 License

```
MIT License — do whatever you want, just don't claim the love letter is yours.
```

---

<p align="center">Made with 💙 by <a href="https://github.com/SniperRavan">SniperRavan</a> for Suji</p>
