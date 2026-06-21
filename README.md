# ⏱️ Timer

A single-screen stopwatch where the **visible clock counts in 2-second steps** while the **real elapsed time stays accurate to the second** underneath. Built with Vite + React + Tailwind CSS in a dark, awwwards-inspired orange/yellow theme.

![Timer app](public/image.png)

🎥 **[Watch the demo / presentation video](https://drive.google.com/file/d/1Mv8tbUv_qgNtMrYOC-pyd_88CPy_Z2Tq/view?usp=sharing)**

---

## ✨ Features

- **2-second visual cadence, 1-second accuracy** — the headline clock advances `00:00 → 00:02 → 00:04`, while the underlying time keeps ticking every second (both shown side by side).
- **Drift-corrected timing** — ticks are computed from a wall-clock anchor, so the count never gains or loses a second even if the browser throttles timers.
- **Accurate pause / resume / reset** — elapsed time is banked across runs.
- **Polished UI** — layered aurora background, film-grain texture, gradient clip-text clock, a live Running/Paused status, and tactile controls.
- **Fully responsive & non-scrolling** — the card stays centered horizontally and vertically from small phones up.

---

## 🧠 The core idea: 1s vs 2s decoupling

There is exactly **one** piece of time state — `actualTime` (seconds elapsed), which ticks every second. The 2-second display value is **derived on render**, never stored separately:

```js
// inside useTimer — pure floor math, no second timer, no state to desync
const uiTime = Math.floor(actualTime / 2) * 2
```

This single-source-of-truth approach means the visible clock and the accurate clock can never drift out of sync. The card shows both values so the decoupling is obvious at a glance.

---

## 🛠️ Tech stack & tools

| Area | Tool |
| --- | --- |
| Build tool | [Vite](https://vite.dev/) 6 |
| UI library | [React](https://react.dev/) 19 |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 3 + PostCSS + Autoprefixer |
| Typography | Google Fonts — Space Grotesk (UI) & Space Mono (clock) |
| Linting | ESLint 9 (flat config) |
| Version control | Git + [GitHub CLI (`gh`)](https://cli.github.com/) |
| Package manager | npm |
| AI pair programmer | [Claude Code](https://claude.com/claude-code) |

---

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

---

## 🗂️ Architecture

State and presentation are strictly separated:

```
src/
├── hooks/
│   └── useTimer.js      # ALL timer state: actualTime (source of truth) + isRunning,
│                        # drift-corrected ticking, strict clearInterval cleanup.
│                        # Returns { actualTime, uiTime, isRunning, start, pause, reset }
├── components/
│   └── Timer.jsx        # Purely presentational card; derives display + heartbeat on render
├── utils/
│   └── formatTime.js    # Pure seconds → HH:MM:SS helper
├── App.jsx              # Composition root: wires the hook into the component
└── main.jsx             # React entry point
```

Key invariant: any new UI value at a different cadence must be **derived during render** from `actualTime` — never mirrored into additional state.

---

## 🤖 Built with Claude Code

This entire app was built through a conversation with **Claude Code**. The build progressed roughly as:

1. Scaffold a clean **Vite + React + Tailwind** project (migrated off Create React App).
2. Implement the `useTimer` hook — single source of truth, drift-corrected 1s tick, strict cleanup.
3. Build the purely presentational `Timer` UI with the orange/yellow theme.
4. Expose `actualTime` vs `uiTime` so the 1s/2s decoupling is visible.
5. Iterate on the design — awwwards-inspired aurora + grain, custom fonts, refined buttons.
6. Make it responsive, centered, and non-scrolling; collapse everything into one card.
7. Push to GitHub with the `gh` CLI.

> 🎥 **Demo / presentation video:** https://drive.google.com/file/d/1Mv8tbUv_qgNtMrYOC-pyd_88CPy_Z2Tq/view?usp=sharing
>
> 📎 **Full Claude Code chat transcript:** _paste your shared chat link here_
