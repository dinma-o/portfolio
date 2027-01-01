import { useEffect, useRef, useState } from 'react'
import PixelArt from './PixelArt.jsx'
import { nav, links } from '../data.js'
import '../styles/startmenu.css'

const apps = [
  ...nav.map(n => ({ href: n.href, label: n.label, detail: n.window, icon: n.icon })),
  { divider: true },
  links.resume && { href: links.resume, label: 'Resume', detail: 'resume.pdf', icon: 'floppy', external: true },
  { href: links.github, label: 'GitHub', detail: 'dinma-o', icon: 'monitor', external: true },
  { href: links.linkedin, label: 'LinkedIn', detail: 'in/chidinmaobiokoye', icon: 'globe', external: true },
].filter(Boolean)

// Start button plus its pop-up menu: the site's navigation, OS style.
export default function StartMenu() {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const button = useRef(null)
  const items = useRef([])

  const close = (refocus = false) => {
    setOpen(false)
    if (refocus) button.current?.focus()
  }

  // Focus the first program when the menu opens; close on outside click.
  useEffect(() => {
    if (!open) return
    items.current[0]?.focus()
    const onDown = e => { if (!wrap.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const onKeyDown = e => {
    const list = items.current.filter(Boolean)
    const i = list.indexOf(document.activeElement)
    const go = n => { e.preventDefault(); list[(n + list.length) % list.length]?.focus() }
    if (e.key === 'ArrowDown') go(i + 1)
    else if (e.key === 'ArrowUp') go(i - 1)
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(list.length - 1)
    else if (e.key === 'Escape') { e.preventDefault(); close(true) }
    else if (e.key === 'Tab') setOpen(false)
  }

  let n = 0
  return (
    <div className="start-wrap" ref={wrap}>
      <button
        ref={button}
        className="start press"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="start-menu"
        onClick={() => setOpen(o => !o)}
      >
        <PixelArt name="heart" width={18} height={16} />
        Start
      </button>
      {open && (
        <div className="start-menu" id="start-menu" role="menu" aria-label="Start" onKeyDown={onKeyDown}>
          <div className="start-menu__band" aria-hidden="true">dinma OS</div>
          <div className="start-menu__list">
            {apps.map((app, k) => {
              if (app.divider) return <div key={`d${k}`} className="start-menu__divider" role="separator" />
              const idx = n++
              return (
                <a
                  key={app.label}
                  ref={el => (items.current[idx] = el)}
                  role="menuitem"
                  tabIndex={-1}
                  className="start-menu__item"
                  href={app.href}
                  onClick={() => close()}
                  {...(app.external ? { target: '_blank', rel: 'noopener' } : {})}
                >
                  <PixelArt name={app.icon} width={24} height={20} />
                  <span className="start-menu__label">{app.label}</span>
                  <span className="start-menu__detail">{app.detail}</span>
                </a>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
