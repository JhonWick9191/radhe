import { useRadhe } from '../hooks/useRadhe';
import { useRouter } from '../hooks/useRouter';
import { TRUST_LOGO_URL } from '../data/images';
import { NAV_LINKS, SITE_INFO } from '../data/siteContent';
import './Footer.css';

export default function Footer() {
  const { navigate } = useRouter();
  const { triggerRadhe } = useRadhe();

  const handleLinkClick = (event, path) => {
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
    navigate(path);
  };

  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-header">
            <img
              src={TRUST_LOGO_URL}
              alt="Shri Thakur Nagri Trust Logo"
              className="footer-logo"
              width="58"
              height="58"
              loading="lazy"
            />
            <div>
              <h2 className="footer-title">{SITE_INFO.name}</h2>
              <p className="footer-subtitle">{SITE_INFO.location}</p>
            </div>
          </div>
          <p className="footer-intro">
            Families of Vrindavan serving in the loving spirit of Shri Radha Krishna — sharing
            warm prasad, new clothes, elder companionship, and Braj festival seva with open hands.
          </p>
          <p className="footer-mantra hindi-text" lang="hi">
            ॥ राधे राधे ॥
          </p>
        </div>

        <nav className="footer-links-col" aria-label="Footer Quick Links">
          <h3 className="footer-col-heading">Quick Links</h3>
          <ul className="footer-links-list">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  className="footer-link"
                  onClick={(e) => handleLinkClick(e, item.path)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/join-us"
                className="footer-link"
                onClick={(e) => handleLinkClick(e, '/join-us')}
              >
                Join Us
              </a>
            </li>
            <li>
              <a
                href="/support-seva"
                className="footer-link"
                onClick={(e) => handleLinkClick(e, '/support-seva')}
              >
                Support Seva
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer-contact-col">
          <h3 className="footer-col-heading">Vrindavan Seva Kendra</h3>
          <address className="footer-address">
            <p className="footer-contact-item">
              <span className="footer-label">Address:</span> {SITE_INFO.address}
            </p>
            <p className="footer-contact-item">
              <span className="footer-label">Phone:</span> +91 9212289833 <br></br>
              <span className="footer-label">Phone:</span> +91 9311264203
            </p>
            <p className="footer-contact-item">
              <span className="footer-label">Email:</span>{' '}
              <a href={`mailto:${SITE_INFO.email}`} className="footer-inline-link">
                {SITE_INFO.email}
              </a>
            </p>
            <p className="footer-contact-item">{SITE_INFO.timings}</p>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="site-container footer-bottom-inner">
          <p className="footer-copyright">{SITE_INFO.copyright}</p>
          <p className="footer-note">Served with devotion in Braj Bhumi, Vrindavan.</p>
        </div>
      </div>
    </footer>
  );
}
