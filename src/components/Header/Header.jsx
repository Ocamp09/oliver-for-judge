import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FEATURES } from "../../config/features";
import "./Header.css";

const HOME_LINK = { label: "Home", href: "/", type: "top" };

const NAV_LINKS = [
  HOME_LINK,
  { label: "About the Candidate", href: "#about", type: "section" },
  ...(FEATURES.events
    ? [{ label: "Upcoming Events", href: "/events", type: "route" }]
    : []),
  { label: "Volunteer", href: "#volunteer", type: "section" },
  { label: "Donate", href: "#donate", type: "section" },
  { label: "Contact Us", href: "#contact", type: "section" },
];

export default function Header({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  /* Update the URL so ScrollManager can handle the destination. */
  const handleNavClick = (e, link) => {
    e.preventDefault();
    setMenuOpen(false);

    if (link.type === "top") {
      if (location.pathname !== "/" || location.hash) {
        navigate("/");
      } else {
        document
          .getElementById("app-scroll-area")
          ?.scrollTo({ top: 0, behavior: "auto" });
      }
      return;
    }

    if (link.type === "section") {
      const target = document.getElementById(link.href.slice(1));
      if (target) {
        target.scrollIntoView();
      } else {
        navigate({ pathname: "/", hash: link.href });
      }
      return;
    }

    if (location.pathname === "/" && location.hash === link.href) {
      document.getElementById(link.href.slice(1))?.scrollIntoView();
      return;
    }

    navigate({ pathname: "/", hash: link.href });
  };

  /* Close menu when clicking outside */
  useEffect(() => {
    function handleClick(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !triggerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  /* Close menu on Escape */
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  /* Lock page scrolling while the mobile menu is open */
  useEffect(() => {
    const scrollArea = document.getElementById("app-scroll-area");
    if (!scrollArea) return;

    scrollArea.style.overflowY = menuOpen ? "hidden" : "";
    return () => {
      scrollArea.style.overflowY = "";
    };
  }, [menuOpen]);

  const isDark = theme === "dark";

  /* Clean SVG icons — Apple SF Symbols style */
  const SunIcon = () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" stroke="none" />
      <line x1="12" y1="2" x2="12" y2="4.5" />
      <line x1="12" y1="19.5" x2="12" y2="22" />
      <line x1="2" y1="12" x2="4.5" y2="12" />
      <line x1="19.5" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="6.76" y2="6.76" />
      <line x1="17.24" y1="17.24" x2="19.07" y2="19.07" />
      <line x1="4.93" y1="19.07" x2="6.76" y2="17.24" />
      <line x1="17.24" y1="6.76" x2="19.07" y2="4.93" />
    </svg>
  );

  const MoonIcon = () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
    </svg>
  );

  return (
    <header className="site-header" role="banner">
      <div className="header-inner container">
        {/* Brand */}
        <Link
          to="/"
          className="brand"
          aria-label="Brandon Oliver for Judge — home"
          onClick={(e) => handleNavClick(e, HOME_LINK)}
        >
          <img
            src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/icon_small.svg`}
            alt=""
            className="header-logo"
          />
          <span className="brand-name">
            <span>BRANDON</span>
            <span>OLIVER</span>
          </span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-office-wrap">
            <span className="brand-office">FOR JUDGE</span>
            <span className="brand-court">Elyria Municipal Court</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) =>
            link.type === "route" ? (
              <Link key={link.label} to={link.href} className="nav-link">
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.label}
              </a>
            ),
          )}

          {/* Theme toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>

        {/* Mobile: theme toggle + hamburger */}
        <div className="header-mobile-controls">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            ref={triggerRef}
            className={`hamburger${menuOpen ? " is-open" : ""}`}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <nav
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map((link) =>
          link.type === "route" ? (
            <Link
              key={link.label}
              to={link.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ) : (
            <a
              key={link.label}
              href={link.href}
              className="mobile-link"
              onClick={(e) => handleNavClick(e, link)}
            >
              {link.label}
            </a>
          ),
        )}
      </nav>
    </header>
  );
}
