import { useRef } from 'react'
import PixelArt from './PixelArt.jsx'
import PhotoViewer from './PhotoViewer.jsx'
import { hero, links } from '../data.js'
import '../styles/home.css'

// Sky decorations. `far` ones are hidden in the phone layout.
const clouds = [
  { art: 'cloudBig', style: { left: -40, top: 250, width: 340 } },
  { art: 'cloudBig', style: { right: -30, top: 60, width: 300 } },
  { art: 'cloudSmall', style: { right: 120, top: 360, width: 260 } },
  { art: 'cloudSmall', style: { left: 230, top: 40, width: 180 }, far: true },
]
const stars = [
  { style: { left: '24%', top: 150 }, size: [30, 23], far: true },
  { style: { right: '24%', top: 90 }, size: [20, 15] },
  { style: { right: '8%', top: 260 }, size: [24, 18], far: true },
]

const shortcuts = [
  // The resume icon only appears once links.resume points at a real PDF.
  links.resume && { label: 'resume.pdf', icon: 'floppy', href: links.resume, external: true },
  { label: 'GitHub', icon: 'monitor', href: links.github, external: true },
  { label: 'LinkedIn', icon: 'globe', href: links.linkedin, external: true },
].filter(Boolean)

export default function Home({ ready = true }) {
  const viewer = useRef(null)
  return (
    <section id="hello" className="home" aria-label="About">
      {clouds.map((c, i) => (
        <PixelArt key={i} name={c.art} className={`sky-art${c.far ? ' far' : ''}`} style={c.style} />
      ))}
      <PixelArt name="hills" className="hills" preserveAspectRatio="none" />
      {stars.map((s, i) => (
        <span key={i} className={`sky-art${s.far ? ' far' : ''}`} style={s.style} aria-hidden="true">
          <PixelArt name="star" width={s.size[0]} height={s.size[1]} />
        </span>
      ))}

      <div className="shorts">
        {/* "me": a retro camera icon that opens my photo. */}
        <button type="button" className="short" onClick={() => viewer.current?.open()}>
          <PixelArt name="camera" width={48} height={40} />
          <span>me</span>
        </button>
        {shortcuts.map(s => (
          <a
            key={s.label}
            className="short"
            href={s.href}
            {...(s.external ? { target: '_blank', rel: 'noopener' } : {})}
          >
            <PixelArt name={s.icon} width={48} height={40} />
            <span>{s.label}</span>
          </a>
        ))}
      </div>
      <PhotoViewer ref={viewer} />

      <figure className="polaroid" aria-hidden="true">
        <span className="tape tape--yellow polaroid__tape polaroid__tape--a" />
        <img src={`${import.meta.env.BASE_URL}me-sm.jpg`} width="360" height="450" alt="" loading="lazy" />
        <figcaption>me.png</figcaption>
        <span className="tape tape--teal polaroid__tape polaroid__tape--b" />
      </figure>

      <div className="stage">
        <div className={`welcome ${ready ? 'welcome--pop' : 'welcome--wait'}`}>
          <div className="welcome__bar">
            <span>welcome.exe</span>
            <span aria-hidden="true">_ □ ×</span>
          </div>
          <span className="welcome__heart" aria-hidden="true">
            <PixelArt name="heart" width={40} height={35} />
          </span>
          <div className="welcome__body">
            <h1 className="hero-name">{hero.name}</h1>
            <div className="role-pill">{hero.role}</div>
            <p className="hero-status">
              {hero.status.map(line => (
                <span key={[].concat(line).join()} className="hero-status__line">
                  {[].concat(line).map((part, i) => (
                    <span key={part}>{i > 0 && <span className="hero-status__dot" aria-hidden="true"> · </span>}{part}</span>
                  ))}
                </span>
              ))}
            </p>
            <p className="hero-blurb">{hero.blurb}</p>
            <div className="hero-actions">
              <a className="btn press hero-btn" href="#experience">View my work →</a>
              <a className="btn btn--yellow press hero-btn" href="#contact">Say hello</a>
            </div>
          </div>
        </div>
      </div>

      {/* The fixed taskbar (Taskbar.jsx) sits over this slot at load. */}
      <div className="taskbar-slot" aria-hidden="true" />
    </section>
  )
}
