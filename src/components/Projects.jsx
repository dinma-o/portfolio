import Window from './Window.jsx'
import ProjectArt from './ProjectArt.jsx'
import { projects } from '../data.js'
import '../styles/projects.css'

export default function Projects() {
  return (
    <Window id="projects" title="C:\dinma\projects" color="var(--yellow)" label="Projects">
      <h2 className="win-title">Projects</h2>
      <div className="grid" data-stagger>
        {projects.map(p => (
          <article className="card" key={p.name}>
            <div className="art" style={{ background: p.color }}>
              <ProjectArt name={p.art} />
            </div>
            <div className="card__body">
              <h3>{p.name}</h3>
              {p.badges && (
                <ul className="badges" aria-label="Highlights">
                  {p.badges.map(b => <li key={b}>{b}</li>)}
                </ul>
              )}
              <p>{p.blurb}</p>
              <p className="card__stack">{p.stack}</p>
              {p.href ? (
                <a className="card__link" href={p.href}>
                  View code<span className="visually-hidden">: {p.name}</span>
                </a>
              ) : (
                <span className="card__private">Private code (internal project)</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </Window>
  )
}
