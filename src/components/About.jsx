import Window from './Window.jsx'
import { about } from '../data.js'
import '../styles/about.css'

// Splits the lead sentence so the key phrase can get a highlighter.
function Lead({ text, highlight }) {
  const i = text.indexOf(highlight)
  if (i < 0) return <p className="about__lead">{text}</p>
  return (
    <p className="about__lead">
      {text.slice(0, i)}
      <mark>{highlight}</mark>
      {text.slice(i + highlight.length)}
    </p>
  )
}

export default function About() {
  return (
    <Window id="about" title="about_me.txt" color="var(--purple)" label="About me" padClass="pad--about" stagger>
      <h2 className="win-title">About me</h2>
      <div className="about" data-stagger>
        <div className="about__text">
          <Lead text={about.lead} highlight={about.highlight} />
          {about.body.map(p => <p key={p}>{p}</p>)}
        </div>
        <aside className="facts" aria-label="Quick facts">
          <div className="facts__bar">properties</div>
          <dl className="facts__list">
            {about.facts.map(f => (
              <div key={f.label} className="facts__row">
                <dt style={{ '--chip': f.color }}>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Window>
  )
}
