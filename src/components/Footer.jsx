import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import SchoolLogo from './SchoolLogo';

const footerLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Girls PU College', path: '/girls-pu-college' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Mandatory Disclosure', path: '/mandatory-disclosure' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Apply Now', path: '/apply' }
];

const mobileQuickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Girls PU College', path: '/girls-pu-college' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Mandatory Disclosure', path: '/mandatory-disclosure' },
  { name: 'Gallery', path: '/gallery' }
];

export const Footer = () => {
  return (
    <footer className="ria-footer">
      {/* Desktop & Tablet Footer (>= 768px) — Untouched */}
      <div className="container ria-footer-container ria-footer-desktop">
        <div className="ria-footer-main">
          {/* Left: Brand Lockup & 1-Line Subtitle */}
          <div className="ria-footer-brand">
            <Link to="/" className="ria-footer-logo-link" aria-label="Rainbow Innovative Academy">
              <SchoolLogo variant="dark" />
            </Link>
            <div className="ria-footer-brand-sub">
              CBSE Day School (Nursery – Class 10) · Affiliation No. {schoolInfo.affiliation.affiliationNo}
            </div>
          </div>

          {/* Center: Compact Navigation Links */}
          <nav className="ria-footer-nav" aria-label="Footer Navigation">
            {footerLinks.map((item) => (
              <Link key={item.name} to={item.path} className="ria-footer-link">
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right: Compact Contact Details */}
          <div className="ria-footer-contact-list">
            <div className="ria-footer-contact-item">
              <MapPin size={14} className="ria-footer-icon" />
              <span>Konadasapura, Budigere Cross, Bengaluru – 560049</span>
            </div>

            <div className="ria-footer-contact-inline">
              <a
                href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                className="ria-footer-contact-item ria-footer-contact-link is-bold"
              >
                <Phone size={14} className="ria-footer-icon" />
                <span>{schoolInfo.contact.phones[0]}</span>
              </a>

              <a
                href={`mailto:${schoolInfo.contact.email}`}
                className="ria-footer-contact-item ria-footer-contact-link ria-footer-email"
              >
                <Mail size={14} className="ria-footer-icon" />
                <span>{schoolInfo.contact.email}</span>
              </a>
            </div>

            <div className="ria-footer-contact-item">
              <Clock size={14} className="ria-footer-icon" />
              <span>Mon – Sat: 8:30 AM – 4:30 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="ria-footer-bottom">
          <div>
            © {new Date().getFullYear()} Rainbow Innovative Academy · RIA Educational Trust. All rights reserved.
          </div>
          <div className="ria-footer-bottom-meta">
            CBSE Affiliation No: {schoolInfo.affiliation.affiliationNo} · Designed and developed by{' '}
            <strong style={{ color: '#F3C669', fontWeight: 700 }}>DCS</strong>
          </div>
        </div>
      </div>

      {/* Mobile Footer (< 768px) — Option 1: Balanced & Executive */}
      <div className="ria-footer-mobile">
        {/* 2. Brand Header */}
        <div className="ria-mfoot-brand">
          <Link to="/" className="ria-footer-logo-link" aria-label="Rainbow Innovative Academy">
            <SchoolLogo variant="dark" />
          </Link>
          <p className="ria-mfoot-tagline">
            CBSE Day School (Nursery – Class 10) · Affiliation No. {schoolInfo.affiliation.affiliationNo}
          </p>
        </div>

        {/* 3. Symmetrical 3x2 Quick Links Grid */}
        <nav className="ria-mfoot-links-grid" aria-label="Mobile Footer Navigation">
          {mobileQuickLinks.map((item) => (
            <Link key={item.name} to={item.path} className="ria-mfoot-link">
              <span className="ria-mfoot-dot" aria-hidden="true" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* 4. Full-Width Primary CTA Button */}
        <Link to="/apply" className="ria-mfoot-cta">
          <span>Apply Now for 2026–27</span>
          <ArrowRight size={16} />
        </Link>

        {/* 5. Frosted Dark Contact Card */}
        <div className="ria-mfoot-contact-card">
          <div className="ria-mfoot-contact-row">
            <MapPin size={15} className="ria-mfoot-icon" />
            <span>Konadasapura, Budigere Cross, Bengaluru – 560049</span>
          </div>

          <a
            href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
            className="ria-mfoot-contact-row ria-mfoot-contact-link"
          >
            <Phone size={15} className="ria-mfoot-icon" />
            <span>{schoolInfo.contact.phones[0]}</span>
          </a>

          <a
            href={`mailto:${schoolInfo.contact.email}`}
            className="ria-mfoot-contact-row ria-mfoot-contact-link ria-footer-email"
          >
            <Mail size={15} className="ria-mfoot-icon" />
            <span>{schoolInfo.contact.email}</span>
          </a>

          <div className="ria-mfoot-contact-row">
            <Clock size={15} className="ria-mfoot-icon" />
            <span>Mon – Sat: 8:30 AM – 4:30 PM</span>
          </div>
        </div>

        {/* 6. Clean Copyright & Credit Bar */}
        <div className="ria-mfoot-copyright">
          <div>© {new Date().getFullYear()} Rainbow Innovative Academy · RIA Educational Trust. All rights reserved.</div>
          <div style={{ marginTop: '0.3rem', color: 'rgba(255, 255, 255, 0.72)' }}>
            Designed and developed by <strong style={{ color: '#F3C669', fontWeight: 700 }}>DCS</strong>
          </div>
        </div>
      </div>

      <style>{`
        .ria-footer {
          background-color: #0D3B1E;
          color: #FAF9F6;
          border-top: 2px solid #D4AF37;
          position: relative;
        }
        .ria-footer-mobile {
          display: none;
        }
        .ria-footer-container {
          padding: 1.65rem 0 1.1rem;
        }
        .ria-footer-main {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.1fr) minmax(0, 1.15fr);
          gap: 1.75rem 2.25rem;
          align-items: center;
        }
        .ria-footer-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.45rem;
        }
        .ria-footer-logo-link {
          display: inline-block;
        }
        .ria-footer-brand-sub {
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.4;
        }

        .ria-footer-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem 1.25rem;
          align-items: center;
        }
        .ria-footer-link {
          color: rgba(255, 255, 255, 0.86);
          font-size: 0.84rem;
          font-weight: 500;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .ria-footer-link:hover {
          color: #F3C669;
        }

        .ria-footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.88);
        }
        .ria-footer-contact-inline {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem 1rem;
          align-items: center;
        }
        .ria-footer-contact-item {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          line-height: 1.4;
        }
        .ria-footer-icon {
          color: #D4AF37;
          flex-shrink: 0;
        }
        .ria-footer-contact-link {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .ria-footer-contact-link.is-bold {
          color: #FFFFFF;
          font-weight: 600;
        }
        .ria-footer-contact-link:hover {
          color: #F3C669;
        }
        .ria-footer-email {
          overflow-wrap: anywhere;
        }

        .ria-footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          margin-top: 1.25rem;
          padding-top: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.4rem 1rem;
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.62);
        }
        .ria-footer-bottom-meta {
          color: rgba(255, 255, 255, 0.72);
          font-weight: 500;
        }

        @media (max-width: 1023px) and (min-width: 768px) {
          .ria-footer-main {
            grid-template-columns: minmax(0, 1fr);
            gap: 1.1rem;
          }
        }

        /* Mobile View (< 768px): Option 1 — Balanced & Executive */
        @media (max-width: 767px) {
          .ria-footer-desktop {
            display: none;
          }
          .ria-footer-mobile {
            display: block;
            padding: 2.5rem 1.5rem;
          }
          .ria-mfoot-tagline {
            font-size: 0.76rem;
            color: rgba(255, 255, 255, 0.75);
            line-height: 1.55;
            margin: 0.75rem 0 0;
          }
          .ria-mfoot-links-grid {
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 1.5rem;
            margin-top: 1.5rem;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.88rem 1.5rem;
          }
          .ria-mfoot-link {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            font-size: 0.86rem;
            font-weight: 500;
            color: rgba(255, 255, 255, 0.9);
            text-decoration: none;
            line-height: 1.3;
          }
          .ria-mfoot-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background-color: #D4AF37;
            flex-shrink: 0;
          }
          .ria-mfoot-cta {
            margin-top: 1.5rem;
            width: 100%;
            padding: 0.88rem 1.5rem;
            border-radius: 9999px;
            background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
            color: #FFFFFF;
            font-family: var(--font-heading);
            font-size: 0.88rem;
            font-weight: 600;
            text-decoration: none;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            box-shadow: 0 6px 18px rgba(212, 175, 55, 0.28);
            transition: background 0.2s ease;
          }
          .ria-mfoot-cta:hover {
            background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          }
          .ria-mfoot-contact-card {
            margin-top: 1.5rem;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(212, 175, 55, 0.25);
            border-radius: 16px;
            padding: 1rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            font-size: 0.78rem;
            color: rgba(255, 255, 255, 0.86);
          }
          .ria-mfoot-contact-row {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            line-height: 1.45;
          }
          .ria-mfoot-contact-link {
            color: inherit;
            text-decoration: none;
          }
          .ria-mfoot-icon {
            color: #D4AF37;
            flex-shrink: 0;
            margin-top: 2px;
          }
          .ria-mfoot-copyright {
            margin-top: 1.5rem;
            padding-top: 1.25rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            text-align: center;
            font-size: 0.69rem;
            color: rgba(255, 255, 255, 0.6);
            line-height: 1.55;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
