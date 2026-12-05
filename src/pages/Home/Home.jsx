import { Link } from 'react-router-dom'
import useSeo from '../../hooks/useSeo'
import { FEATURES } from '../../config/features'
import logo from '../../assets/logo.jpeg'
import headshot from '../../assets/headshot.jpg'
import './Home.css'

export default function Home() {
  useSeo({ path: '/' })
  return (
    <section className="home-page" id="home">
      <div className="home-inner container">

        {/* Logo */}
        <div className="home-logo-wrap">
          <img
            src={logo}
            alt="Oliver for Judge campaign logo"
            className="home-logo"
            width="969"
            height="620"
          />
        </div>

        <p className="home-eyebrow">Press Release — 2027 Judicial Campaign</p>
        <h1 className="home-headline">Brandon G. Oliver for Judge<br />Elyria Municipal Court</h1>
        <p className="home-headline-sub">Experience, Accountability, Community</p>
        <div className="home-divider" aria-hidden="true" />

        {/* Two-column: text + headshot */}
        <div className="home-layout">
          <div className="home-body">
            <p className="home-paragraph">
              Oliver and his wife, Whitney, live in Elyria, where they raised five children in their blended
              family. Oliver is a 1996 graduate of Elyria High School, and started college at LCCC before
              transferring to Ohio State for a B.A. in English and studying law at Cleveland State. He opened
              Oliver Legal Services upon graduation, where he represented clients in criminal defense, family
              law, and probate matters. In 2018 he took a position as a prosecutor for the Elyria Law
              Director’s Office. Since 2023 he has served as a Magistrate in the Lorain County Domestic
              Relations/Juvenile Court by appointment of the Honorable Sherry L. Glass.
            </p>

            <p className="home-paragraph">
              Oliver’s judicial philosophy is rooted in accountability. He firmly believes that as a public
              servant he is accountable to the people and his oath to uphold the Constitution, and the
              courtroom must be a place where the consequences that follow unlawful actions are the onus of
              the individual and not the burden of victims, taxpayers, or the community.
            </p>

            <p className="home-paragraph">
              Brandon Oliver is a founding team member of the Elyria Municipal Recovery Court. He is
              active in the Lorain County Bar Association and was elected by his legal peers as President for
              the 2025-2026 term. Oliver is a volunteer in the CMBA 3Rs program teaching Constitutional Law to
              high schoolers, a mock trial coach and judge in Lorain County for more than a decade, and a
              repeat guest lecturer at Akron Law School. Oliver has served on the board of directors for Road
              to Hope and Save Our Children. He is an active member of Clean Up Elyria and Lorain County
              Relay for Life.
            </p>

            <div className="home-quote">
              <p>
                “My balanced professional background, combined with my lived experience, gives me a unique
                perspective on the people and matters that come before the Elyria Municipal Court. I believe
                this has prepared me to fulfill the responsibilities of the bench with the fairness, independence,
                and integrity the position demands. My professional and personal life have been committed to
                helping others. I see the role of Judge as another opportunity to contribute to making our
                community a place we can all be proud to call home.”
              </p>
            </div>

            <div className="home-jurisdiction">
              <h3>Court Jurisdiction</h3>
              <p>
                The Elyria Municipal Court’s jurisdiction includes the cities of Elyria and North Ridgeville;
                the villages of Grafton and Lagrange; and the townships of Carlisle, Columbia, Eaton, Elyria,
                Grafton and Lagrange.
              </p>
            </div>
          </div>

          {/* Headshot */}
          <div className="home-photo-wrap">
            <div className="home-photo-frame">
              <img
                src={headshot}
                alt="Brandon Oliver, candidate for Elyria Municipal Court Judge"
                className="home-photo"
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="home-photo-caption">Magistrate, Lorain County Juvenile Court</p>
          </div>
        </div>

        <div className="home-cta-row">
          {FEATURES.events && (
            <Link to="/events" className="btn btn-outline">Upcoming Events</Link>
          )}
          <a href="#donate" className="btn btn-primary">Support Brandon</a>
        </div>

      </div>
    </section>
  )
}
