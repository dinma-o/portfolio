import { useCallback, useEffect, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Taskbar from './components/Taskbar.jsx'
import useActiveSection from './hooks/useActiveSection.js'
import Boot from './components/Boot.jsx'
import { shouldBoot } from './boot.js'

const SECTIONS = ['hello', 'about', 'experience', 'projects', 'skills', 'contact']

export default function App() {
  const active = useActiveSection(SECTIONS)
  const [booting] = useState(shouldBoot)
  const [ready, setReady] = useState(!booting)
  const onBooted = useCallback(() => setReady(true), [])

  // Links like /portfolio/#projects: the browser tried to jump before the
  // page existed, so jump once it has rendered.
  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="cq">
      <div className="page">
        <TopBar active={active} />
        <main>
          <Home ready={ready} />
          <div className="wrap">
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
          </div>
        </main>
        <Taskbar active={active} />
        {booting && <Boot onDone={onBooted} />}
      </div>
    </div>
  )
}
