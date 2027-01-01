import Window from './Window.jsx'
import { skills } from '../data.js'
import '../styles/skills.css'

// Stickers tilt and change shape in a repeating pattern across the whole lid.
const TILTS = [-4, 3, -2, 4, -3, 2]
const SHAPES = ['999px', '6px', '14px 4px']

export default function Skills() {
  let n = 0
  return (
    <Window id="skills" title="my_laptop.png" color="var(--teal)" label="Skills" padClass="pad--skills">
      <h2 className="win-title">Skills</h2>
      <div className="lid" data-stagger>
        {skills.map(({ group, color, items }) => (
          <div className="sk-row" key={group} style={{ '--c': color }}>
            <h3>{group}</h3>
            <ul className="stickers">
              {items.map(item => {
                const i = n++
                return (
                  <li
                    key={item}
                    className="sticker"
                    style={{ '--tilt': `${TILTS[i % 6]}deg`, '--shape': SHAPES[i % 3] }}
                  >
                    {item}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Window>
  )
}
