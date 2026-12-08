import { Link } from 'react-router-dom';
import { DEVELOPER, NAV, SITE } from '../data/content.js';
import mark from '../assets/fbi-mark.png';
import Icon from './Icon.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="ring-stripe" aria-hidden="true" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src={mark} alt="FBI Association logo" width="64" height="64" />
            <div>
              <strong>FBI Association</strong>
              <span>Friends Business Insights</span>
            </div>
          </div>
          <p>
            A nationwide network of ethical entrepreneurs who grow together through collaboration,
            trust, leadership and service.
          </p>
          <p className="footer-motto">“{SITE.motto}”</p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/enrollment">Enrollment</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <ul className="footer-contact">
            <li>
              <Icon name="phone" size={18} /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={18} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <Icon name="pin" size={18} /> <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</span>
          <span className="footer-slogan">{SITE.slogan}</span>
        </div>
      </div>
      <div className="footer-credit">
        <div className="container">
          Developed by{' '}
          <a href={DEVELOPER.url} target="_blank" rel="noopener noreferrer">
            {DEVELOPER.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
