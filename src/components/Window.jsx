import useReveal from '../hooks/useReveal.js'
import '../styles/window.css'

// A retro desktop window: coloured title bar plus content area.
export default function Window({ id, title, color, label, padClass = '', stagger = false, children }) {
  const [ref, reveal] = useReveal()
  return (
    // The link target (section) never moves; only the window inside animates.
    // Browsers aim anchor scrolls at the animated box, which made links land
    // with the title bar under the top bar.
    <section id={id} ref={ref} className="win-slot" aria-label={label}>
      <div className={`win reveal-${reveal}`}>
        <div className="bar" style={{ background: color }}>
          <span>{title}</span>
          <span aria-hidden="true">_ □ ×</span>
        </div>
        <div className={`pad ${padClass}`} {...(stagger ? { 'data-stagger': '' } : {})}>{children}</div>
      </div>
    </section>
  )
}
