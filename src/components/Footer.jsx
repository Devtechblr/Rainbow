import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

const footerLinksCol1 = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Girls PU College', path: '/girls-pu-college' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Campus Life', path: '/campus-life' }
];

const footerLinksCol2 = [
  { name: 'Mandatory Disclosure', path: '/mandatory-disclosure' },
  { name: 'Apply Now', path: '/apply' },
  { name: 'Enquiry & Visit', path: '/contact' },
  { name: 'Gallery', path: '/gallery' }
];

export const Footer = () => {
  return (
    <footer className="ria-footer">
      <div className="container ria-footer-container">
        <div className="ria-footer-split">
          {/* Left Side: Brand Identity Row + 2-Column Compact Link Grid */}
          <div className="ria-footer-left">
            <div className="ria-footer-brand">
              <Link to="/" className="ria-footer-logo-link" aria-label="Rainbow Innovative Academy">
                <div className="ria-footer-logo-badge">
                  <img
                    src="/images/school/official-ria-logo.jpg"
                    alt="Rainbow Innovative Academy"
                    className="ria-footer-logo-img"
                  />
                </div>
              </Link>
              <div className="ria-footer-brand-text">
                <div className="ria-footer-brand-name">Rainbow Innovative Academy</div>
                <div className="ria-footer-brand-sub">
                  Co-educational CBSE Day School (Nursery to Class 10) · Affiliation No.{' '}
                  {schoolInfo.affiliation.affiliationNo} · Code: {schoolInfo.affiliation.schoolCode}
                </div>
              </div>
            </div>

            <nav className="ria-footer-links-grid" aria-label="Footer Navigation">
              <div className="ria-footer-links-col">
                {footerLinksCol1.map((item) => (
                  <Link key={item.name} to={item.path} className="ria-footer-link">
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="ria-footer-links-col">
                {footerLinksCol2.map((item) => (
                  <Link key={item.name} to={item.path} className="ria-footer-link">
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>

          {/* Right Side: Compact Contact List + Warm Gold CTA */}
          <div className="ria-footer-right">
            <div className="ria-footer-contact-list">
              <div className="ria-footer-contact-item">
                <MapPin size={16} className="ria-footer-icon" />
                <span>Erappa Garden, Budigere Cross, Konadasapura, Bengaluru – 560049</span>
              </div>

              <div className="ria-footer-contact-item">
                <Phone size={16} className="ria-footer-icon" />
                <a
                  href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                  className="ria-footer-contact-link is-bold"
                >
                  {schoolInfo.contact.phones[0]}
                </a>
              </div>

              <div className="ria-footer-contact-item">
                <Mail size={16} className="ria-footer-icon" />
                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  className="ria-footer-contact-link ria-footer-email"
                >
                  {schoolInfo.contact.email}
                </a>
              </div>

              <div className="ria-footer-contact-item">
                <Clock size={16} className="ria-footer-icon" />
                <span>{schoolInfo.contact.officeHours}</span>
              </div>
            </div>

            <div className="ria-footer-cta-wrap">
              <Link to="/apply" className="ria-footer-cta">
                <span>Admissions Enquiry 2026–27</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="ria-footer-bottom">
          <div>
            © {new Date().getFullYear()} Rainbow Innovative Academy. Governed by RIA Educational
            Trust. All rights reserved.
          </div>
          <div className="ria-footer-bottom-meta">
            Affiliation No: {schoolInfo.affiliation.affiliationNo} · Code:{' '}
            {schoolInfo.affiliation.schoolCode}
          </div>
        </div>
      </div>

      <style>{`
        .ria-footer {
          background-color: #0D3B1E;
          color: #FAF9F6;
          border-top: 2px solid rgba(212, 175, 55, 0.6);
          position: relative;
        }
        .ria-footer-container {
          padding: 2.5rem 0 1.5rem;
        }
        .ria-footer-split {
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          align-items: stretch;
        }
        .ria-footer-left {
          border-right: 1px solid rgba(255, 255, 255, 0.15);
          padding-right: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .ria-footer-brand {
          display: flex;
          align-items: center;
          gap: 0.95rem;
        }
        .ria-footer-logo-link {
          display: inline-block;
          flex-shrink: 0;
        }
        .ria-footer-logo-badge {
          background-color: #FFFFFF;
          padding: 0.35rem 0.6rem;
          border-radius: 12px;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
        }
        .ria-footer-logo-img {
          height: 38px;
          width: auto;
          max-width: 170px;
          object-fit: contain;
          display: block;
        }
        .ria-footer-brand-name {
          font-family: var(--font-heading);
          font-size: 1.08rem;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.25;
        }
        .ria-footer-brand-sub {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.78);
          line-height: 1.45;
          margin-top: 0.2rem;
        }
        .ria-footer-links-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.65rem 2rem;
          margin-top: 1.5rem;
        }
        .ria-footer-links-col {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .ria-footer-link {
          font-size: 0.88rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: color 0.2s ease;
          width: fit-content;
        }
        .ria-footer-link:hover {
          color: #F3C669;
        }
        .ria-footer-right {
          padding-left: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .ria-footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          font-size: 0.88rem;
          color: rgba(255, 255, 255, 0.9);
        }
        .ria-footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          line-height: 1.45;
        }
        .ria-footer-icon {
          color: #D4AF37;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .ria-footer-contact-link {
          color: rgba(255, 255, 255, 0.9);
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
        .ria-footer-cta-wrap {
          margin-top: 1.25rem;
        }
        .ria-footer-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 700;
          padding: 0.65rem 1.5rem;
          border-radius: 9999px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .ria-footer-cta:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          transform: translateY(-1px);
        }
        .ria-footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: 1.5rem;
          padding-top: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem 1rem;
          font-size: 0.76rem;
          color: rgba(255, 255, 255, 0.62);
        }
        .ria-footer-bottom-meta {
          color: rgba(255, 255, 255, 0.72);
          font-weight: 500;
        }

        /* Compact Mobile & Tablet (< 1024px) */
        @media (max-width: 1023px) {
          .ria-footer-container {
            padding: 2rem 1.25rem 1.35rem;
          }
          .ria-footer-split {
            grid-template-columns: minmax(0, 1fr);
          }
          .ria-footer-left {
            border-right: none;
            padding-right: 0;
          }
          .ria-footer-brand {
            padding-bottom: 1.15rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            align-items: flex-start;
          }
          .ria-footer-logo-img {
            height: 34px;
          }
          .ria-footer-brand-name {
            font-size: 0.98rem;
          }
          .ria-footer-brand-sub {
            font-size: 0.74rem;
          }
          .ria-footer-links-grid {
            margin-top: 0;
            padding: 1.15rem 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            gap: 0.5rem 1rem;
          }
          .ria-footer-links-col {
            gap: 0.5rem;
          }
          .ria-footer-link {
            font-size: 0.8rem;
          }
          .ria-footer-right {
            padding-left: 0;
            padding-top: 1.15rem;
          }
          .ria-footer-contact-list {
            gap: 0.55rem;
            font-size: 0.8rem;
          }
          .ria-footer-cta-wrap {
            margin-top: 1rem;
          }
          .ria-footer-cta {
            width: 100%;
            justify-content: center;
            padding: 0.72rem 1.25rem;
            font-size: 0.86rem;
          }
          .ria-footer-bottom {
            flex-direction: column;
            align-items: center;
            text-align: center;
            margin-top: 1.25rem;
            padding-top: 0.9rem;
            font-size: 0.74rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
