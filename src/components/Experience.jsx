import { useRef, useState } from 'react'
import Window from './Window.jsx'
import { experience } from '../data.js'
import '../styles/experience.css'

export default function Experience() {
  const [open, setOpen] = useState(0)
  const tabs = useRef([])

  // Arrow keys, Home and End move between folder tabs (standard tab list).
  const onKeyDown = e => {
    if (e.target.getAttribute('role') !== 'tab') return
    const last = experience.length - 1
    const next = {
      ArrowRight: open === last ? 0 : open + 1,
      ArrowLeft: open === 0 ? last : open - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setOpen(next)
    tabs.current[next]?.focus()
  }

  return (
    <Window id="experience" title="experience_folder" color="var(--pink)" label="Experience">
      <h2 className="win-title win-title--lg">Experience</h2>
      <div>
        <div className="tabs" role="tablist" aria-label="Employers" onKeyDown={onKeyDown}>
          {experience.map((job, i) => (
            <button
              key={job.org}
              ref={el => (tabs.current[i] = el)}
              className="tab"
              type="button"
              role="tab"
              id={`tab-${i}`}
              aria-selected={open === i}
              aria-controls={`panel-${i}`}
              tabIndex={open === i ? 0 : -1}
              style={{ '--tint': job.tint }}
              onClick={() => setOpen(i)}
            >
              {job.org}
            </button>
          ))}
        </div>
        {experience.map((job, i) => (
          <div
            key={job.org}
            className="folder"
            data-stagger
            role="tabpanel"
            id={`panel-${i}`}
            aria-labelledby={`tab-${i}`}
            hidden={open !== i}
            tabIndex={0}
            style={{ '--tint': job.tint }}
          >
            {job.roles.map(role => (
              <div className="job" key={role.title}>
                <div className="job__head">
                  <div className="job__titles">
                    <div className="job__title">{role.title}</div>
                    {role.subtitle && <div className="job__org">{role.subtitle}</div>}
                  </div>
                  <div className="job__dates">{role.dates}</div>
                </div>
                <ul>
                  {role.points.map(p => <li key={p}>{p}</li>)}
                </ul>
                <p className="job__stack">{role.stack}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Window>
  )
}
