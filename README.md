# Timer

A single-screen stopwatch built with **Vite + React 19 + Tailwind CSS** — dark UI with a vibrant orange→yellow gradient.

## Scripts

```bash
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Architecture

State and UI are strictly separated:

- `src/hooks/useTimer.js` — all timer state. Single source of truth `secondsElapsed`, drift-corrected 1s ticking, strict `clearInterval` cleanup.
- `src/components/Timer.jsx` — purely presentational; derives the clock display and a 2-second visual pulse from `secondsElapsed` on render.
- `src/App.jsx` — wires the hook into the component.
- `src/utils/formatTime.js` — pure `seconds → HH:MM:SS` helper.
