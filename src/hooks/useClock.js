import { useEffect, useState } from 'react'

const fmt = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

// Local time as "3:42 PM", updated on each minute boundary.
export default function useClock() {
  const [now, setNow] = useState(() => fmt(new Date()))
  useEffect(() => {
    let timer
    const tick = () => {
      setNow(fmt(new Date()))
      timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    return () => clearTimeout(timer)
  }, [])
  return now
}
