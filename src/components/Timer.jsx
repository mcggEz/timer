import { formatTime } from '../utils/formatTime'

/**
 * Timer — PURELY presentational.
 *
 * Owns no state. It receives the source of truth (`actualTime`), the derived
 * 2-second value (`uiTime`), and the control callbacks as props. Everything
 * lives in a single card: the clock, the controls, and an always-visible
 * readout of actualTime vs uiTime that makes the 1s/2s decoupling obvious.
 *
 * The styling takes cues from award-winning sites: a layered aurora background,
 * film-grain texture, custom display type, gradient clip-text, and tactile
 * micro-interactions — all within the orange/yellow theme. The card is centered
 * horizontally and vertically and is responsive from small phones up.
 */
export default function Timer({ actualTime, uiTime, isRunning, start, pause, reset }) {
  // The headline clock renders the 2-second-cadence value: it only changes on
  // even seconds, demonstrating the decoupling from the accurate underlying time.
  const display = formatTime(uiTime)

  // Subtle heartbeat driven by the *actual* 1s tick, so the scene breathes every
  // second even while the digits step every two.
  const heartbeatOn = actualTime % 2 === 0

  return (
    <main className="relative h-screen overflow-y-auto bg-neutral-950">
      {/* Layered aurora — fixed so it covers the viewport regardless of scroll. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-96 w-96 animate-float-slow rounded-full bg-amber-500/20 blur-[120px]" />
        <div className="absolute -right-24 bottom-1/4 h-[28rem] w-[28rem] animate-float-slower rounded-full bg-orange-600/20 blur-[140px]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/10 blur-[100px]" />
      </div>

      {/* Film grain over the whole page. */}
      <div aria-hidden="true" className="grain-overlay" />

      {/* Single centered card — horizontally and vertically. */}
      <div className="relative z-10 flex min-h-full flex-col items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl backdrop-blur-xl sm:rounded-[2rem] sm:p-10">
          {/* Eyebrow + run status. */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-neutral-500">
              Stopwatch
            </span>
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isRunning ? 'animate-pulse bg-amber-400' : 'bg-neutral-600'
                }`}
              />
              {isRunning ? 'Running' : 'Paused'}
            </span>
          </div>

          {/* Clock + warm glow gated by the 1s heartbeat. Type scales with screen. */}
          <div className="relative my-8 flex flex-col items-center justify-center sm:my-10">
            <div
              className={`absolute h-44 w-44 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 blur-3xl transition-opacity duration-700 sm:h-52 sm:w-52 ${
                heartbeatOn ? 'opacity-30' : 'opacity-10'
              }`}
              aria-hidden="true"
            />
            <h1
              className="relative bg-gradient-to-br from-amber-300 via-orange-400 to-orange-600 bg-clip-text font-mono text-5xl font-bold tabular-nums tracking-tighter text-transparent drop-shadow-[0_0_40px_rgba(249,115,22,0.35)] sm:text-6xl md:text-7xl"
              aria-live="polite"
            >
              {display}
            </h1>
            <p className="relative mt-3 text-[0.625rem] uppercase tracking-[0.3em] text-neutral-500 sm:text-xs">
              Counting in 2-second steps
            </p>
          </div>

          {/* Controls — fixed, equal widths so the row never shifts between
              Start/Pause and stays visually balanced with Reset. */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={isRunning ? pause : start}
              className="w-28 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 py-3 text-sm font-semibold uppercase tracking-wider text-neutral-950 shadow-[0_8px_30px_-6px_rgba(249,115,22,0.6)] outline-none transition-all duration-200 hover:scale-[1.03] hover:brightness-105 focus-visible:ring-2 focus-visible:ring-amber-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 active:scale-95 sm:w-32 sm:py-3.5"
            >
              {isRunning ? 'Pause' : 'Start'}
            </button>

            <button
              onClick={reset}
              className="w-28 rounded-full border border-white/15 bg-white/5 py-3 text-sm font-semibold uppercase tracking-wider text-orange-200/90 outline-none backdrop-blur transition-colors duration-200 hover:border-orange-400/40 hover:bg-orange-500/10 focus-visible:ring-2 focus-visible:ring-amber-300/50 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:w-32 sm:py-3.5"
            >
              Reset
            </button>
          </div>

          {/* Always-visible readout: actualTime climbs every second, uiTime every
              two — the 1s/2s decoupling at a glance, in the same card. */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 font-mono">
            <div>
              <div className="mb-1 text-xs text-neutral-500">actualTime (1s)</div>
              <div className="text-2xl font-bold tabular-nums text-amber-300">{actualTime}s</div>
              <div className="text-xs text-neutral-400">{formatTime(actualTime)}</div>
            </div>
            <div className="border-l border-white/10 pl-6">
              <div className="mb-1 text-xs text-neutral-500">uiTime (2s)</div>
              <div className="text-2xl font-bold tabular-nums text-amber-300">{uiTime}s</div>
              <div className="text-xs text-neutral-400">{formatTime(uiTime)}</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
