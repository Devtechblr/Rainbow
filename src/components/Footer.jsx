import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, ChevronDown, GraduationCap } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export const Footer = () => {
  const [openSections, setOpenSections] = useState({
    navigation: false,
    stages: false,
    contact: true
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--plum-deep)',
        color: 'var(--cream-warm)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(242, 202, 82, 0.18)'
      }}
    >
      {/* Brand Accent Line */}
      <div className="brand-palette-line" />

      {/* Main Footer Container */}
      <div className="container footer-container" style={{ padding: '3.5rem 0 1.75rem' }}>
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(260px, 1.35fr) minmax(175px, 0.9fr) minmax(215px, 1.05fr) minmax(240px, 1.15fr)',
            gap: 'clamp(1.75rem, 3vw, 3.25rem)',
            marginBottom: '2.5rem',
            alignItems: 'start'
          }}
        >
          {/* Col 1: Complete Official Logo & School Heritage */}
          <div className="footer-brand-col" style={{ maxWidth: '430px' }}>
            <div className="footer-logo-wrap" style={{ marginBottom: '1.25rem' }}>
              <Link to="/" style={{ display: 'inline-block' }}>
                <div
                  className="footer-logo-box"
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '12px',
                    display: 'inline-block',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  <img
                    src="/images/school/official-ria-logo.jpg"
                    alt="Rainbow Innovative Academy"
                    className="footer-logo-img"
                    style={{
                      height: '46px',
                      width: 'auto',
                      maxWidth: '220px',
                      objectFit: 'contain',
                      display: 'block'
                    }}
                  />
                </div>
              </Link>
            </div>

            <p className="footer-brand-desc" style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
              A premier CBSE-affiliated co-educational day school in Konadasapura, Bengaluru. Nurturing academic excellence, creative discovery, and ethical leadership from Early Years through Class 10.
            </p>

            <div
              className="footer-cbse-box"
              style={{
                padding: '0.85rem 1.15rem',
                backgroundColor: 'rgba(242, 202, 82, 0.1)',
                border: '1px solid rgba(242, 202, 82, 0.28)',
                borderRadius: '12px',
                fontSize: '0.82rem',
                color: 'var(--cream-warm)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem', color: 'var(--yellow-sunshine)', fontWeight: 700 }}>
                <ShieldCheck size={16} />
                <span>CBSE Affiliated Institution</span>
              </div>
              <div style={{ color: 'var(--text-light-muted)' }}>
                Affiliation No: <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{schoolInfo.affiliation.affiliationNo}</span> · School Code: <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{schoolInfo.affiliation.schoolCode}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Institutional Navigation */}
          <div className="footer-accordion-section">
            <button
              type="button"
              className="footer-accordion-btn"
              onClick={() => toggleSection('navigation')}
              aria-expanded={openSections.navigation}
            >
              <h4
                className="footer-heading"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'var(--yellow-sunshine)',
                  letterSpacing: '0.06em',
                  marginBottom: '1.25rem',
                  textTransform: 'uppercase'
                }}
              >
                Navigation
              </h4>
              <ChevronDown
                size={18}
                className={`footer-accordion-chevron ${openSections.navigation ? 'is-rotated' : ''}`}
              />
            </button>
            <div className={`footer-accordion-panel ${openSections.navigation ? 'is-open' : ''}`}>
              <ul className="footer-nav-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us & Heritage', path: '/about' },
                { name: 'Mandatory Disclosure (CBSE)', path: '/mandatory-disclosure' },
                { name: 'Campus Life & Gallery', path: '/gallery' },
                { name: 'Admissions 2026–27', path: '/admissions' },
                { name: 'Apply Now & Enquiry', path: '/apply' }
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      color: 'var(--text-light-muted)',
                      fontSize: '0.9rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--yellow-sunshine)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--text-light-muted)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <ChevronRight size={14} color="var(--yellow-sunshine)" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            </div>
          </div>

          {/* Col 3: Academic Stages (Short & Concise) */}
          <div className="footer-accordion-section">
            <button
              type="button"
              className="footer-accordion-btn"
              onClick={() => toggleSection('stages')}
              aria-expanded={openSections.stages}
            >
              <h4
                className="footer-heading"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'var(--yellow-sunshine)',
                  letterSpacing: '0.06em',
                  marginBottom: '1.25rem',
                  textTransform: 'uppercase'
                }}
              >
                Academic Stages
              </h4>
              <ChevronDown
                size={18}
                className={`footer-accordion-chevron ${openSections.stages ? 'is-rotated' : ''}`}
              />
            </button>
            <div className={`footer-accordion-panel ${openSections.stages ? 'is-open' : ''}`}>
              <ul className="footer-stages-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { title: 'Early Years (Pre-Nursery – UKG)', desc: 'Montessori & Sensory Play-Way Discovery' },
                { title: 'Primary Stage (Classes 1 to 5)', desc: 'Smart Class & Foundational Competencies' },
                { title: 'Middle Stage (Classes 6 to 8)', desc: 'Disciplinary STEM Labs, Coding & Olympiad' },
                { title: 'Secondary Stage (Classes 9 & 10)', desc: 'Rigorous CBSE Board Preparation' }
              ].map((stage, i) => (
                <li key={i} style={{ fontSize: '0.88rem' }}>
                  <div style={{ color: '#FFFFFF', fontWeight: 600 }}>{stage.title}</div>
                  <div style={{ color: 'var(--text-light-muted)', fontSize: '0.8rem' }}>{stage.desc}</div>
                </li>
              ))}
            </ul>
            </div>
          </div>

          {/* Col 4: Verified Contact */}
          <div className="footer-accordion-section">
            <button
              type="button"
              className="footer-accordion-btn"
              onClick={() => toggleSection('contact')}
              aria-expanded={openSections.contact}
            >
              <h4
                className="footer-heading"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: 'var(--yellow-sunshine)',
                  letterSpacing: '0.06em',
                  marginBottom: '1.25rem',
                  textTransform: 'uppercase'
                }}
              >
                Campus Desk
              </h4>
              <ChevronDown
                size={18}
                className={`footer-accordion-chevron ${openSections.contact ? 'is-rotated' : ''}`}
              />
            </button>
            <div className={`footer-accordion-panel ${openSections.contact ? 'is-open' : ''}`}>
              <div className="footer-contact-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                <MapPin size={17} color="var(--yellow-sunshine)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span style={{ color: 'var(--text-light-muted)', lineHeight: 1.5 }}>
                  {schoolInfo.contact.address}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Phone size={17} color="var(--yellow-sunshine)" style={{ flexShrink: 0 }} />
                <a
                  href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                  style={{ color: '#FFFFFF', transition: 'color 0.2s', fontWeight: 600 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--yellow-sunshine)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                >
                  {schoolInfo.contact.phones[0]}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Mail size={17} color="var(--yellow-sunshine)" style={{ flexShrink: 0 }} />
                <a
                  href={`mailto:${schoolInfo.contact.email}`}
                  style={{ color: 'var(--text-light-muted)', transition: 'color 0.2s', overflowWrap: 'anywhere' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-light-muted)')}
                >
                  {schoolInfo.contact.email}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Clock size={17} color="var(--yellow-sunshine)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'var(--text-light-muted)' }}>{schoolInfo.contact.officeHours}</span>
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <Link
                  to="/apply"
                  className="btn-coral"
                  style={{
                    padding: '0.65rem 1.25rem',
                    fontSize: '0.86rem',
                    width: '100%',
                    justifyContent: 'center'
                  }}
                >
                  <GraduationCap size={16} />
                  <span>Admissions Enquiry 2026–27</span>
                </Link>
              </div>
            </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="footer-bottom-bar"
          style={{
            borderTop: '1px solid rgba(242, 202, 82, 0.16)',
            paddingTop: '1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.84rem',
            color: 'var(--text-light-muted)'
          }}
        >
          <div>
            © {new Date().getFullYear()} Rainbow Innovative Academy. Governed by RIA Educational Trust. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '0.65rem 1.15rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link to="/mandatory-disclosure" style={{ color: 'var(--text-light-muted)', transition: 'color 0.2s' }}>
              Mandatory Disclosure
            </Link>
            <span>•</span>
            <Link to="/admissions" style={{ color: 'var(--text-light-muted)', transition: 'color 0.2s' }}>
              Admissions
            </Link>
            <span>•</span>
            <Link to="/apply" style={{ color: 'var(--yellow-sunshine)', transition: 'color 0.2s', fontWeight: 600 }}>
              Apply Now
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-accordion-btn {
          display: block;
          width: 100%;
          text-align: left;
          background: none;
          border: none;
          padding: 0;
          cursor: default;
          pointer-events: none;
        }
        .footer-accordion-chevron {
          display: none;
        }
        .footer-accordion-panel {
          display: block;
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 2.25rem !important;
          }
        }
        @media (max-width: 767px) {
          .footer-container {
            padding: 1.75rem 1.15rem 1.25rem !important;
          }
          .footer-grid {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 0.5rem !important;
            margin-bottom: 1.25rem !important;
          }
          .footer-brand-col {
            max-width: 100% !important;
            padding-bottom: 0.65rem;
          }
          .footer-logo-wrap {
            margin-bottom: 0.75rem !important;
          }
          .footer-logo-box {
            padding: 0.35rem 0.65rem !important;
            border-radius: 10px !important;
          }
          .footer-logo-img {
            height: 36px !important;
          }
          .footer-brand-desc {
            font-size: 0.84rem !important;
            line-height: 1.5 !important;
            margin-bottom: 0.75rem !important;
          }
          .footer-cbse-box {
            padding: 0.6rem 0.85rem !important;
            font-size: 0.78rem !important;
          }
          .footer-accordion-section {
            border-top: 1px solid rgba(242, 202, 82, 0.14);
          }
          .footer-accordion-btn {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            padding: 0.7rem 0.15rem;
            min-height: 44px;
            cursor: pointer;
            pointer-events: auto;
          }
          .footer-heading {
            margin-bottom: 0 !important;
            font-size: 0.88rem !important;
          }
          .footer-accordion-chevron {
            display: block !important;
            color: var(--yellow-sunshine);
            transition: transform 0.25s ease;
            flex-shrink: 0;
          }
          .footer-accordion-chevron.is-rotated {
            transform: rotate(180deg);
          }
          .footer-accordion-panel {
            display: none;
            padding: 0.15rem 0.15rem 0.85rem;
          }
          .footer-accordion-panel.is-open {
            display: block;
          }
          .footer-nav-list {
            gap: 0.5rem !important;
          }
          .footer-stages-list {
            gap: 0.55rem !important;
          }
          .footer-contact-list {
            gap: 0.6rem !important;
            font-size: 0.84rem !important;
          }
          .footer-bottom-bar {
            padding-top: 1rem !important;
            gap: 0.6rem !important;
            font-size: 0.78rem !important;
          }
        }
        @media (max-width: 380px) {
          .footer-container {
            padding: 1.5rem 0.95rem 1.1rem !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
