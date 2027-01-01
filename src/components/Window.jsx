import useReveal from '../hooks/useReveal.js'
import '../styles/window.css'

// A retro desktop window: coloured title bar plus content area.
export default function Window({ id, title, color, label, padClass = '', stagger = false, children }) {
  const [ref, reveal] = useReveal()
  return (
    <section id={id} ref={ref} className={`win reveal-${reveal}`} aria-label={label}>
      <div className="bar" style={{ background: color }}>
        <span>{title}</span>
        <span aria-hidden="true">_ □ ×</span>
      </div>
      <div className={`pad ${padClass}`} {...(stagger ? { 'data-stagger': '' } : {})}>{children}</div>
    </section>
  )
}
