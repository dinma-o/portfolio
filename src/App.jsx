import TopBar from './components/TopBar.jsx'
import Home from './components/Home.jsx'

export default function App() {
  return (
    <div className="cq">
      <div className="page">
        <TopBar />
        <main>
          <Home />
        </main>
      </div>
    </div>
  )
}
