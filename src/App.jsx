import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header    from './components/Header/Header'
import Hero      from './components/Hero/Hero'
import About     from './components/About/About'
import Volunteer from './components/Volunteer/Volunteer'
import Donate    from './components/Donate/Donate'
import Footer    from './components/Footer/Footer'
import Privacy   from './pages/Privacy/Privacy'
import './App.css'

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Volunteer />
      <Donate />
    </main>
  )
}

export default function App() {
  return (
    <Router basename="/oliver-for-judge">
      <div className="app-layout">
        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  )
}
