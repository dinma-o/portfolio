import '../styles/window.css'

// A retro desktop window: coloured title bar plus content area.
export default function Window({ id, title, color, label, padClass = '', children }) {
  return (
    <section id={id} className="win" aria-label={label}>
      <div className="bar" style={{ background: color }}>
        <span>{title}</span>
        <span aria-hidden="true">_ □ ×</span>
      </div>
      <div className={`pad ${padClass}`}>{children}</div>
    </section>
  )
}
