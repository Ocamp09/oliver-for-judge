import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaXTwitter, FaTiktok } from 'react-icons/fa6'
import './Footer.css'

const FOOTER_LINKS = {
  Info: [
    { label: 'About',   href: '#about', type: 'section' },
    { label: 'Privacy', href: '/privacy', type: 'route' },
    { label: 'Contact', href: 'mailto:elect@brandonoliverforjudge', type: 'email' },
  ],
  Support: [
    { label: 'Donate',    href: '#donate', type: 'section' },
    { label: 'Join Team', href: '#volunteer', type: 'section' },
  ],
}

const SOCIAL_LINKS = [
  { 
    label: 'Facebook', 
    href: '#facebook',  // TODO: Add Facebook URL
    icon: FaFacebook,
    platform: 'facebook',
    username: '@BrandonOliverForJudge'  // TODO: Replace with actual username
  },
  { 
    label: 'Instagram', 
    href: '#instagram',  // TODO: Add Instagram URL
    icon: FaInstagram,
    platform: 'instagram',
    username: '@brandonoliverforjudge'  // TODO: Replace with actual username
  },
  { 
    label: 'X (Twitter)', 
    href: '#twitter',  // TODO: Add X/Twitter URL
    icon: FaXTwitter,
    platform: 'twitter',
    username: '@BrandonOliver4J'  // TODO: Replace with actual username
  },
  { 
    label: 'TikTok', 
    href: '#tiktok',  // TODO: Add TikTok URL
    icon: FaTiktok,
    platform: 'tiktok',
    username: '@brandonoliverforjudge'  // TODO: Replace with actual username
  },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (e, href) => {
    e.preventDefault();
    
    // If we're not on the home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete, then scroll to section
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Already on home page, just scroll to section
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner container">
        {/* Brand */}
        <div className="footer-brand">
          <span className="footer-brand-icon" aria-hidden="true">⚖</span>
          <div className="footer-brand-text">
            <span className="footer-brand-name">Brandon Oliver</span>
            <span className="footer-brand-sub">for Judge</span>
          </div>
          <p className="footer-tagline">
            Integrity. Experience. Justice for All.
          </p>
        </div>

        {/* Link columns */}
        <nav className="footer-nav" aria-label="Footer navigation">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="footer-col">
              <h3 className="footer-col-heading">{group}</h3>
              <ul className="footer-col-list">
                {links.map(({ label, href, type }) => (
                  <li key={label}>
                    {type === 'route' ? (
                      <Link to={href} className="footer-link">
                        {label}
                      </Link>
                    ) : type === 'section' ? (
                      <a 
                        href={href} 
                        className="footer-link"
                        onClick={(e) => handleSectionClick(e, href)}
                      >
                        {label}
                      </a>
                    ) : (
                      <a href={href} className="footer-link">
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Social Media */}
        <div className="footer-social">
          <h3 className="footer-col-heading">Follow Us</h3>
          <ul className="footer-social-list" aria-label="Social media links">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon, platform, username }) => (
              <li key={platform}>
                <a 
                  href={href} 
                  className="footer-social-link"
                  aria-label={`${label}: ${username}`}
                  title={`${label}: ${username}`}
                >
                  <Icon className="social-icon" aria-hidden="true" />
                  <span className="social-username">{username}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container">
          <p className="footer-legal">
            Paid for by Oliver for Judge.{' '}
            &copy; {CURRENT_YEAR} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
