import { Link } from 'react-router-dom'
import useSeo from '../../hooks/useSeo'
import About from '../../components/About/About'
import './AboutPage.css'

export default function AboutPage() {
  useSeo({
    title: 'About Brandon G. Oliver | Candidate for Elyria Municipal Court Judge',
    description:
      'Brandon G. Oliver’s experience as a defense attorney, Elyria Municipal Court lead prosecutor, and Lorain County Magistrate — and the accountability-first philosophy behind his 2027 campaign for Elyria Municipal Court Judge.',
    path: '/about',
  })

  return (
    <main>
      <h1 className="about-page-title">About Brandon G. Oliver</h1>
      <About />
      <section className="about-page-jurisdiction">
        <h2>Court Jurisdiction</h2>
        <p>
          The Elyria Municipal Court’s jurisdiction includes the cities of Elyria and North Ridgeville; the villages of Grafton and Lagrange; and the townships of Carlisle, Columbia, Eaton, Elyria, Grafton and Lagrange.
        </p>
      </section>
      <div className="about-page-cta">
        <Link to="/events" className="btn btn-outline">Upcoming Events</Link>
        <Link to="/#donate" className="btn btn-primary">Support Brandon</Link>
      </div>
    </main>
  )
}
