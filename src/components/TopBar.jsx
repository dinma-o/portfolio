import PixelArt from './PixelArt.jsx'
import { nav } from '../data.js'
import '../styles/topbar.css'

export default function TopBar({ active }) {
  // On the home screen, About stays underlined (as in the mockup).
  const here = active === 'hello' ? 'about' : active
  return (
    <nav className="nv" aria-label="Main">
      <a className="brand" href="#hello">dinma.exe</a>
      <div className="ni">
        {nav.map(item => (
          <a key={item.href} href={item.href} aria-current={item.href === `#${here}` ? 'true' : undefined}>
            <PixelArt name={item.icon} width={24} height={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
      <div className="mnav">
        {nav.filter(item => item.short).map(item => (
          <a key={item.href} href={item.href} aria-current={item.href === `#${here}` ? 'true' : undefined}>{item.short}</a>
        ))}
      </div>
    </nav>
  )
}
