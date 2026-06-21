import { useState, useRef, useEffect, useCallback } from 'react'

/**
 * useTimer — owns ALL timer state and behaviour.
 *
 * Design rules:
 *  - Single source of truth: `actualTime` (seconds elapsed) is the only time
 *    primitive we persist. Anything the UI needs at a different cadence is
 *    *derived* from it during render, so there is no second piece of state that
 *    can drift out of sync.
 *  - 1s vs 2s decoupling: `actualTime` advances every real second; `uiTime` is
 *    derived by snapping `actualTime` down to the nearest even second
 *    (`floor(t / 2) * 2`), giving a value that only changes every 2 seconds.
 *    Pure floor math — no extra timer, no extra state.
 *  - Drift-corrected ticking: instead of blindly doing `prev + 1` (which
 *    accumulates setInterval scheduling error), each tick recomputes elapsed
 *    seconds from a captured wall-clock anchor. The interval merely decides
 *    *when* to re-read the clock.
 *  - Strict cleanup: every interval we create is torn down via clearInterval
 *    when the timer pauses or the consuming component unmounts — no leaks.
 *
 * @returns {{ actualTime: number, uiTime: number, isRunning: boolean,
 *   start: () => void, pause: () => void, reset: () => void }}
 */
export function useTimer() {
  const [actualTime, setActualTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  // Wall-clock anchor for the current run, and the seconds already banked from
  // previous runs (so pause/resume stays accurate). Refs, not state: mutating
  // them must never trigger a re-render.
  const startTimestampRef = useRef(0)
  const bankedSecondsRef = useRef(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return

    // Anchor this run to the current wall-clock time.
    startTimestampRef.current = Date.now()

    // Tick ~4x/second so the displayed value flips promptly on the right second
    // boundary; the value itself is computed from elapsed wall-clock time, so a
    // late or coalesced tick can never make us lose or gain a second.
    intervalRef.current = setInterval(() => {
      const runSeconds = Math.floor(
        (Date.now() - startTimestampRef.current) / 1000,
      )
      setActualTime(bankedSecondsRef.current + runSeconds)
    }, 250)

    // Strict teardown: runs when isRunning flips to false or on unmount.
    return () => {
      clearInterval(intervalRef.current)
      intervalRef.current = null
      // Bank the elapsed time so a future resume continues from here.
      bankedSecondsRef.current += Math.floor(
        (Date.now() - startTimestampRef.current) / 1000,
      )
    }
  }, [isRunning])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setActualTime(0)
    bankedSecondsRef.current = 0
  }, [])

  // DERIVED, never stored: the 2-second-cadence value the UI renders. Snapping
  // to the nearest even second is what visibly decouples uiTime from actualTime.
  const uiTime = Math.floor(actualTime / 2) * 2

  return { actualTime, uiTime, isRunning, start, pause, reset }
}
