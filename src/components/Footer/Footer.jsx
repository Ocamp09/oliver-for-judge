import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FEATURES } from "../../config/features";
import "./Footer.css";

const FOOTER_LINKS = {
  Info: [
    { label: "Home", href: "/", type: "top" },
    { label: "About", href: "#about", type: "section" },
    ...(FEATURES.events
      ? [{ label: "Events", href: "/events", type: "route" }]
      : []),
    { label: "Privacy", href: "/privacy", type: "route" },
  ],
  Support: [
    { label: "Donate", href: "#donate", type: "section" },
    { label: "Join Team", href: "#volunteer", type: "section" },
  ],
};

const SOCIAL_LINKS = [
  {
    label: "X (Twitter)",
    href: "https://x.com/boliverforjudge",
    icon: FaXTwitter,
    platform: "twitter",
    username: "@boliverforjudge",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/brandonoliverforjudge",
    icon: FaInstagram,
    platform: "instagram",
    username: "@brandonoliverforjudge",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/BrandonOliverForJudge",
    icon: FaFacebook,
    platform: "facebook",
    username: "@BrandonOliverForJudge",
  },
  // {
  //   label: 'TikTok',
  //   href: '#tiktok',
  //   icon: FaTiktok,
  //   platform: 'tiktok',
  //   username: 'TikTok — TBD',
  // },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollLinkClick = (e, link) => {
    e.preventDefault();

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

    if (location.pathname === "/" && location.hash === link.href) {
      document.getElementById(link.href.slice(1))?.scrollIntoView();
    } else {
      navigate({ pathname: "/", hash: link.href });
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner container">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-brand-lockup">
            <img
              src={`${import.meta.env.BASE_URL.replace(/\/$/, "")}/icon_small.svg`}
              alt=""
              className="footer-brand-logo"
            />
            <span className="footer-brand-name">
              <span>BRANDON</span>
              <span>OLIVER</span>
            </span>
            <span className="footer-brand-divider" aria-hidden="true" />
            <span className="footer-brand-office-wrap">
              <span className="footer-brand-sub">FOR JUDGE</span>
              <span className="footer-brand-court">Elyria Municipal Court</span>
            </span>
          </div>
          <p className="footer-tagline">
            Experience, Accountability, Community
          </p>
        </div>

        {/* Link columns */}
        <nav className="footer-nav" aria-label="Footer navigation">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div
              key={group}
              className={`footer-col footer-col-${group.toLowerCase()}`}
            >
              <h3 className="footer-col-heading">{group}</h3>
              <ul className="footer-col-list">
                {links.map(({ label, href, type }) => (
                  <li key={label}>
                    {type === "route" ? (
                      <Link to={href} className="footer-link">
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        className="footer-link"
                        onClick={(e) =>
                          handleScrollLinkClick(e, { href, type })
                        }
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Social */}
        <div className="footer-social">
          <h3 className="footer-col-heading">Follow Us</h3>
          <ul className="footer-social-list" aria-label="Social media links">
            {SOCIAL_LINKS.map(
              ({ label, href, icon: Icon, platform, username }) => (
                <li key={platform}>
                  <a
                    href={href}
                    className="footer-social-link"
                    aria-label={`${label}: ${username}`}
                    title={`${label}: ${username}`}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <Icon className="social-icon" aria-hidden="true" />
                    <span className="social-username">{username}</span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container">
          <p className="footer-legal">
            Paid for by Oliver for Judge. &copy; {CURRENT_YEAR} All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
