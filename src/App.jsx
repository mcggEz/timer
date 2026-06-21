import { useTimer } from './hooks/useTimer'
import Timer from './components/Timer'

/**
 * App is the composition root: it owns the hook instance and wires its state
 * and callbacks into the presentational <Timer />. Swapping the UI or the hook
 * independently stays trivial because neither knows about the other's internals.
 */
export default function App() {
  const timer = useTimer()
  return <Timer {...timer} />
}
