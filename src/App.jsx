import TopBar from './components/TopBar.jsx'
import Home from './components/Home.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'

export default function App() {
  return (
    <div className="cq">
      <div className="page">
        <TopBar />
        <main>
          <Home />
          <div className="wrap">
            <Experience />
            <Projects />
          </div>
        </main>
      </div>
    </div>
  )
}
