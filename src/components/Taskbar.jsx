import StartMenu from './StartMenu.jsx'
import useClock from '../hooks/useClock.js'
import { nav } from '../data.js'
import '../styles/taskbar.css'

// The OS taskbar, fixed to the bottom of the screen on every page position.
export default function Taskbar({ active }) {
  const time = useClock()
  // The home screen has no nav entry of its own: its window is welcome.exe.
  const current = nav.find(n => n.href === `#${active}`) ?? { window: 'welcome.exe' }

  return (
    <footer className="taskbar" aria-label="Taskbar">
      <StartMenu />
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
