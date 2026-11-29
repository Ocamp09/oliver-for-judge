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
          <p className="hero-eyebrow">Candidate for Judge</p>
          <h1 className="hero-heading">
            A Career Built on <span className="hero-name">Justice</span>
          </h1>
          <p className="hero-tagline">
            Integrity. Experience. Justice for All.
          </p>
        </div>
      </div>
    </section>
  );
}
