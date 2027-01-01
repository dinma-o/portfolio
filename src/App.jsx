import { useEffect } from 'react'
import TopBar from './components/TopBar.jsx'
import Home from './components/Home.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Taskbar from './components/Taskbar.jsx'
import useActiveSection from './hooks/useActiveSection.js'

const SECTIONS = ['hello', 'experience', 'projects', 'skills', 'contact']

export default function App() {
  const active = useActiveSection(SECTIONS)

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
          <Home />
          <div className="wrap">
            <Experience />
            <Projects />
            <Skills />
            <Contact />
          </div>
        </main>
        <Taskbar active={active} />
      </div>
    </div>
  )
}
