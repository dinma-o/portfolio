import PixelArt from './PixelArt.jsx'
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
  { label: 'resume.pdf', icon: 'floppy', href: links.resume ?? '#contact' },
  { label: 'GitHub', icon: 'monitor', href: links.github, external: true },
  { label: 'LinkedIn', icon: 'globe', href: links.linkedin, external: true },
]

export default function Home() {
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

      <div className="stage">
        <div className="welcome">
          <div className="welcome__bar">
            <span>welcome.exe</span>
            <span aria-hidden="true">_ □ ×</span>
          </div>
          <span className="welcome__heart" aria-hidden="true">
            <PixelArt name="heart" width={40} height={35} />
          </span>
          <div className="welcome__body">
            <div className="photo">
              {/* TODO: replace with the real photo; keep both tape strips. */}
              <div className="photo__slot">Your photo</div>
              <div className="tape tape--yellow photo__tape photo__tape--a" aria-hidden="true" />
              <div className="tape tape--teal photo__tape photo__tape--b" aria-hidden="true" />
            </div>
            <h1 className="hero-name">{hero.name}</h1>
            <div className="role-pill">{hero.role}</div>
            <p className="hero-blurb">{hero.blurb}</p>
            <div className="hero-actions">
              <a className="btn press hero-btn" href="#experience">Log in →</a>
              <a className="btn btn--yellow press hero-btn" href="#contact">Guest: say hello</a>
            </div>
          </div>
        </div>
      </div>

      <div className="taskbar">
        <a className="start press" href="#experience">
          <PixelArt name="heart" width={18} height={16} />
          Start
        </a>
        <span className="task">welcome.exe</span>
        <span className="task task--status">online</span>
      </div>
    </section>
  )
}
