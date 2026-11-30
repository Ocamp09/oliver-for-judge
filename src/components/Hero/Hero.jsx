import logo from "../../assets/logo.jpeg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section" id="top" aria-label="Hero">
      <div className="hero-inner container">
        {/* Large centered logo */}
        <div className="hero-logo-wrap">
          <img
            src={logo}
            alt="Oliver for Judge - Brandon Oliver for Judge"
            className="hero-logo"
          />
        </div>

        {/* Tagline */}
        <div className="hero-content">
          <p className="hero-eyebrow">Candidate for Judge · Elyria Municipal Court</p>
          <h1 className="hero-heading">
            <span className="hero-name">Experience, Accountability, Community</span>
          </h1>
          <p className="hero-tagline">
            Brandon G. Oliver for Judge — Elyria Municipal Court 2027
          </p>
        </div>
      </div>
    </section>
  );
}
