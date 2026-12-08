import { useState } from 'react';
import { useRadhe } from '../hooks/useRadhe';
import { useRouter } from '../hooks/useRouter';
import { TRUST_LOGO_URL } from '../data/images';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';
import Button from './Button';
import './Navbar.css';

export default function Navbar() {
  const { currentPath, navigate } = useRouter();
  const { triggerRadhe } = useRadhe();
  const [openPath, setOpenPath] = useState(null);
  const menuOpen = openPath === currentPath;

  const handleNavClick = (event, path) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    triggerRadhe(event.currentTarget);
    setOpenPath(null);
    navigate(path);
  };

  return (
    <header className="site-header">
      <div className="site-container navbar-inner">
        <a
          href="/"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label={`${SITE_INFO.name} - Home`}
        >
          <img
            src={TRUST_LOGO_URL}
            alt="Shri Thakur Nagri Trust, Vrindavan Logo"
            className="navbar-logo"
            width="52"
            height="52"
          />
          <span className="navbar-brand-text">
            <span className="navbar-brand-title">{SITE_INFO.name}</span>
            <span className="navbar-brand-sub">{SITE_INFO.location}</span>
          </span>
        </a>

        <nav className="navbar-nav" aria-label="Primary Navigation">
          <ul className="navbar-links">
            {NAV_LINKS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className={`navbar-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.path)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-actions">
          <Button to="/support-seva" variant="primary" size="sm" className="navbar-cta">
            Support Seva
          </Button>

          <button
            type="button"
            className={`navbar-toggle${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpenPath((prev) => (prev === currentPath ? null : currentPath))}
          >
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
            <span className="navbar-toggle-bar" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation-menu"
        className={`mobile-dropdown${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="site-container mobile-dropdown-inner">
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.path)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mobile-nav-cta">
            <Button
              to="/support-seva"
              variant="primary"
              className="mobile-support-btn"
              onClick={() => setOpenPath(null)}
            >
              Donate / Support Seva
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
