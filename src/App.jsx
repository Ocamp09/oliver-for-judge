import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigationType,
} from 'react-router-dom'
import Header    from './components/Header/Header'
import About     from './components/About/About'
import Volunteer from './components/Volunteer/Volunteer'
import Donate    from './components/Donate/Donate'
import Footer    from './components/Footer/Footer'
import Privacy   from './pages/Privacy/Privacy'
import Home      from './pages/Home/Home'
import Events    from './pages/Events/Events'
import { FEATURES } from './config/features'
import './App.css'

function scrollToPosition(scrollArea, top) {
  const previousBehavior = scrollArea.style.scrollBehavior
  scrollArea.style.scrollBehavior = 'auto'

  try {
    scrollArea.scrollTo(0, top)
  } finally {
    scrollArea.style.scrollBehavior = previousBehavior
  }
}

function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map())
  const currentKey = useRef(location.key)

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const scrollArea = document.getElementById('app-scroll-area')
    let hideScrollbarTimeout

    const savePosition = () => {
      positions.current.set(currentKey.current, scrollArea.scrollTop)
      scrollArea.classList.add('is-scrolling')
      window.clearTimeout(hideScrollbarTimeout)
      hideScrollbarTimeout = window.setTimeout(() => {
        scrollArea.classList.remove('is-scrolling')
      }, 800)
    }

    scrollArea.addEventListener('scroll', savePosition, { passive: true })
    return () => {
      scrollArea.removeEventListener('scroll', savePosition)
      window.clearTimeout(hideScrollbarTimeout)
      scrollArea.classList.remove('is-scrolling')
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    const scrollArea = document.getElementById('app-scroll-area')

    if (currentKey.current !== location.key) {
      positions.current.set(currentKey.current, scrollArea.scrollTop)
      currentKey.current = location.key
    }

    const hashTarget = location.hash
      ? document.getElementById(location.hash.slice(1))
      : null

    if (hashTarget) {
      hashTarget.scrollIntoView()
    } else if (navigationType === 'POP') {
      scrollToPosition(scrollArea, positions.current.get(location.key) ?? 0)
    } else {
      scrollToPosition(scrollArea, 0)
    }
  }, [location.key, location.hash, navigationType])

  return null
}

/* Home: press release → about → volunteer → donate */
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
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return (
    <Router>
      <ScrollManager />
      <div className="app-layout">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <div
          id="app-scroll-area"
          className="app-scroll-area"
          role="region"
          aria-label="Page content"
          tabIndex={0}
        >
          <Routes>
            <Route path="/"        element={<MainPage />} />
            {FEATURES.events && (
              <Route path="/events" element={<Events />} />
            )}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </Router>
  )
}
