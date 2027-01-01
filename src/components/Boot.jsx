import { useEffect, useState } from 'react'
import PixelArt from './PixelArt.jsx'
import { rememberBoot } from '../boot.js'
import '../styles/boot.css'

const RUN_MS = 1500 // boot length before it powers on by itself
const FAILSAFE_MS = 2500 // the overlay is gone by now whatever happens

// "dinma OS" boot screen. Any key, click, tap or scroll skips it.
export default function Boot({ onDone }) {
  const [phase, setPhase] = useState('run') // run | off | gone

  useEffect(() => {
    rememberBoot()
    const powerOn = () => setPhase(p => (p === 'run' ? 'off' : p))
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart']
    events.forEach(e => window.addEventListener(e, powerOn, { passive: true }))
    const auto = setTimeout(powerOn, RUN_MS)
    const failsafe = setTimeout(() => setPhase('gone'), FAILSAFE_MS)
    return () => {
      events.forEach(e => window.removeEventListener(e, powerOn))
      clearTimeout(auto)
      clearTimeout(failsafe)
    }
  }, [])

  // Let the CRT collapse play, then remove the overlay and reveal the desktop.
  useEffect(() => {
    if (phase === 'off') {
      onDone()
      const t = setTimeout(() => setPhase('gone'), 320)
      return () => clearTimeout(t)
    }
    if (phase === 'gone') onDone()
  }, [phase, onDone])

  if (phase === 'gone') return null
  return (
    <div className={`boot boot--${phase}`} aria-hidden="true">
      <div className="boot__screen">
        <PixelArt name="heart" width={72} height={64} className="boot__heart" />
        <div className="boot__title">dinma OS</div>
        <div className="boot__bar">
          {Array.from({ length: 10 }, (_, i) => <span key={i} style={{ '--i': i }} />)}
        </div>
        <ul className="boot__log">
          <li>loading portfolio... <b>ok</b></li>
          <li>mounting projects... <b>ok</b></li>
          <li>hello, visitor</li>
        </ul>
        <div className="boot__hint">
          <span className="boot__hint-key">press any key to continue</span>
          <span className="boot__hint-tap">tap to skip</span>
        </div>
      </div>
    </div>
  )
}
