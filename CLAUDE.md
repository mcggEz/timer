# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-screen stopwatch-style **Timer** app: Vite + React 19 + Tailwind CSS v3. Dark UI with a vibrant orange→yellow gradient design system.

## Commands

- `npm run dev` — Vite dev server with HMR (default http://localhost:5173)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — ESLint (flat config, `eslint.config.js`)

There is no test runner configured — the CRA/Jest setup was removed during the Vite migration. If you add tests, wire up Vitest (it pairs with Vite) rather than reaching for `react-scripts`.

## Architecture — the one thing to understand

State and presentation are strictly separated, and there is exactly **one** time primitive. Everything else is derived.

- `src/hooks/useTimer.js` — owns ALL timer state. The single source of truth is `secondsElapsed` (plus an `isRunning` flag). Ticking is **drift-corrected**: it does not do `prev + 1`; each tick recomputes elapsed seconds from a captured `Date.now()` anchor (stored in refs) so a late/coalesced `setInterval` callback can never lose or gain a second. Pause/resume is accurate via a `bankedSecondsRef`. The interval is always torn down in the `useEffect` cleanup (strict `clearInterval`) on pause and unmount.
- `src/components/Timer.jsx` — **purely presentational**. Owns no state; receives `secondsElapsed`, `isRunning`, and the `start`/`pause`/`reset` callbacks as props. Both the clock string and the visual cadence are derived during render — the 2-second pulse is `Math.floor(secondsElapsed / 2) % 2`, computed straight off the source of truth so it can never fall out of sync.
- `src/App.jsx` — composition root: calls `useTimer()` and spreads the result into `<Timer />`. Nothing else lives here.
- `src/utils/formatTime.js` — pure `seconds → HH:MM:SS` helper.

When adding features, preserve these invariants: keep new derived UI state computed in render (do not mirror `secondsElapsed` into additional state), keep `Timer.jsx` free of timer logic, and ensure any new interval/timeout has matching cleanup.

## Styling

Tailwind utility classes only; the gradient identity is `from-orange-500 to-yellow-400` (and `from-orange-400 via-orange-500 to-yellow-300` for text) on a `bg-neutral-950` background. `tailwind.config.js` `content` globs `./index.html` and `./src/**/*.{js,jsx}` — if classes silently stop applying, that glob is the first thing to check.
