/**
 * Pure helper: turn a count of elapsed seconds into a zero-padded HH:MM:SS
 * string. No state, no side effects — trivially testable and reused by render.
 */
export function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
}
