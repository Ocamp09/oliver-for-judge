import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header    from './components/Header/Header'
import About     from './components/About/About'
import Volunteer from './components/Volunteer/Volunteer'
import Donate    from './components/Donate/Donate'
import Footer    from './components/Footer/Footer'
import Privacy   from './pages/Privacy/Privacy'
import Home      from './pages/Home/Home'
import Events    from './pages/Events/Events'
import AboutPage from './pages/AboutPage/AboutPage'
import './App.css'

/* The main home route shows: press release → about → volunteer → donate */
function MainPage() {
  return (
    <main>
      <Home />
      <About />
      <Volunteer />
      <Donate />
    </main>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <Router basename="/oliver-for-judge">
      <div className="app-layout">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <Routes>
          <Route path="/"        element={<MainPage />} />
          <Route path="/about"   element={<AboutPage />} />
          <Route path="/events"  element={<Events />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  )
}
