import PixelArt from './PixelArt.jsx'
import useClock from '../hooks/useClock.js'
import { nav } from '../data.js'
import '../styles/taskbar.css'

// The OS taskbar, fixed to the bottom of the screen on every page position.
export default function Taskbar({ active }) {
  const time = useClock()
  const current = nav.find(n => n.href === `#${active}`) ?? nav[0]

  return (
    <footer className="taskbar" aria-label="Taskbar">
      <a className="start press" href="#experience">
        <PixelArt name="heart" width={18} height={16} />
        Start
      </a>
      {/* key remounts the label so it fades in on each change */}
      <span className="task" key={current.window}>
        <span className="visually-hidden">Now viewing: </span>
        {current.window}
      </span>
      <span className="task task--status">
        <span className="tray-dot" aria-hidden="true" />
        <span className="tray-online">online</span>
        <time className="tray-clock">{time}</time>
      </span>
    </footer>
  )
}
