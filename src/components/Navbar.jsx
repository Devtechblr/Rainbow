import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, ChevronRight, GraduationCap, Sparkles, Home, Info, FileCheck, Images, BookOpen } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerTop, setDrawerTop] = useState(72);
  const headerRef = useRef(null);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About Us', path: '/about', icon: Info },
    { name: 'Girls PU College', path: '/girls-pu-college', icon: BookOpen },
    { name: 'Mandatory Disclosure', path: '/mandatory-disclosure', icon: FileCheck },
    { name: 'Gallery', path: '/gallery', icon: Images },
    { name: 'Admissions', path: '/admissions', icon: GraduationCap }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Keep mobile drawer aligned right below the sticky header
  useEffect(() => {
    const updateDrawerTop = () => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        setDrawerTop(Math.max(0, Math.round(rect.bottom)));
      }
    };
    if (mobileMenuOpen) {
      updateDrawerTop();
      window.addEventListener('resize', updateDrawerTop);
      window.addEventListener('scroll', updateDrawerTop, { passive: true });
    }
    return () => {
      window.removeEventListener('resize', updateDrawerTop);
      window.removeEventListener('scroll', updateDrawerTop);
    };
  }, [mobileMenuOpen]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Institutional Utility Bar: Deep Forest Green #0A3612 */}
      <div
        className="top-utility-bar"
        style={{
          backgroundColor: 'var(--plum-deep)',
          color: 'var(--cream-warm)',
          fontSize: '0.8rem',
          fontWeight: 500,
          borderBottom: '1px solid rgba(242, 202, 82, 0.18)'
        }}
      >
        <div
          className="container top-bar-container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            paddingTop: '0.45rem',
            paddingBottom: '0.45rem',
            gap: '0.5rem 1rem'
          }}
        >
          {/* Left: Admissions & CBSE Affiliation info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              className="top-admissions-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'rgba(242, 202, 82, 0.18)',
                color: 'var(--yellow-sunshine)',
                border: '1px solid rgba(242, 202, 82, 0.42)',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '0.22rem 0.65rem',
                borderRadius: '50px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                lineHeight: 1.2
              }}
            >
              <span className="top-admissions-pulse" aria-hidden="true" />
              <Sparkles size={11} className="top-admissions-sparkle" />
              <span>Admissions Open 2026–27</span>
            </span>
            <span
              style={{
                color: 'var(--text-light-muted)',
                fontSize: '0.78rem',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                lineHeight: 1.2
              }}
              className="hide-sm"
            >
              CBSE Affiliation: <strong style={{ color: '#FFFFFF' }}>{schoolInfo.affiliation.affiliationNo}</strong>
            </span>
          </div>

          {/* Right: Direct Desk Contact & Email */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '0.78rem',
              color: 'var(--text-light-muted)',
              whiteSpace: 'nowrap'
            }}
          >
            <a
              href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
              className="top-phone-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#FFFFFF', transition: 'color 0.2s' }}
            >
              <Phone size={12} style={{ color: 'var(--coral-vibrant)' }} />
              <span>{schoolInfo.contact.phones[0]}</span>
            </a>
            <span style={{ opacity: 0.3 }} className="hide-mobile">|</span>
            <a
              href={`mailto:${schoolInfo.contact.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-light-muted)', transition: 'color 0.2s' }}
              className="hide-mobile"
            >
              <Mail size={12} style={{ color: 'var(--coral-vibrant)' }} />
              <span>{schoolInfo.contact.email}</span>
            </a>
          </div>
        </div>

        {/* Brand Accent Palette Line */}
        <div className="brand-palette-line" />
      </div>

      {/* Main Sticky Header (Desktop: Floating Glass Island Pill | Mobile: Full-width Ivory Header) */}
      <header
        ref={headerRef}
        className={`main-header ${isScrolled ? 'is-scrolled' : ''}`}
      >
        <div className="container">
          <div className="header-container">
          {/* Complete Official Logo: Transparent vector crest + crisp wordmark */}
          <Link
            to="/"
            className="header-logo-link"
            aria-label="Rainbow Innovative Academy - Home"
          >
            <img
              src="/images/school/ria-crest.svg"
              alt=""
              aria-hidden="true"
              className="header-crest-logo"
            />
            <span className="header-wordmark">
              <span className="header-wordmark-main">RAINBOW</span>
              <span className="header-wordmark-sub">INNOVATIVE ACADEMY</span>
            </span>
          </Link>

          {/* Desktop Navigation (Centered evenly between Logo and CTA) */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`desktop-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="desktop-nav-indicator" />}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA: Sleek Warm Gold Pill Button */}
          <Link to="/apply" className="desktop-apply-cta">
            <GraduationCap size={16} />
            <span>Apply Now</span>
          </Link>

          {/* Mobile Hamburger Toggle — Premium Golden Signature Button */}
          <button
            type="button"
            className={`mobile-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span className="signature-burger" aria-hidden="true">
              <span className="signature-line signature-line-top" />
              <span className="signature-line signature-line-mid" />
              <span className="signature-line signature-line-bot" />
            </span>
          </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: `${drawerTop}px`,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(6, 34, 11, 0.68)',
              backdropFilter: 'blur(8px)',
              zIndex: 980
            }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              className="mobile-drawer-panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: '#FAF9F6',
                width: '100%',
                maxHeight: `calc(100vh - ${drawerTop}px)`,
                overflowY: 'auto',
                padding: '1rem 1.15rem 1.35rem',
                boxShadow: '0 20px 40px rgba(6, 34, 11, 0.28)',
                borderBottom: '3px solid #D4AF37'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <nav aria-label="Mobile Navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '1.1rem' }}>
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  const IconComp = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`mobile-nav-item ${isActive ? 'is-active' : ''}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.68rem 0.85rem',
                        borderRadius: '8px',
                        borderLeft: isActive ? '3px solid #D4AF37' : '3px solid transparent',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: isActive ? 700 : 500,
                        fontSize: '0.94rem',
                        color: isActive ? '#0D3B1E' : 'var(--text-dark)',
                        backgroundColor: isActive ? 'rgba(212, 175, 55, 0.14)' : 'transparent',
                        textDecoration: 'none',
                        transition: 'background-color 0.2s ease, color 0.2s ease'
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
                        <IconComp
                          size={16}
                          color={isActive ? '#C8962E' : '#536857'}
                          style={{ flexShrink: 0 }}
                        />
                        <span>{link.name}</span>
                      </span>
                      <ChevronRight size={16} color={isActive ? '#C8962E' : 'rgba(13, 59, 30, 0.35)'} />
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile Actions: Anchored with subtle divider */}
              <div
                style={{
                  borderTop: '1px solid rgba(13, 59, 30, 0.1)',
                  paddingTop: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem'
                }}
              >
                <Link
                  to="/apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-coral"
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    justifyContent: 'center',
                    padding: '0.82rem 1.25rem',
                    color: '#FFFFFF'
                  }}
                >
                  <GraduationCap size={18} />
                  <span>Apply Now (Session 2026–27)</span>
                </Link>

                <a
                  href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                  className="mobile-secondary-call-btn"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.55rem',
                    width: '100%',
                    padding: '0.78rem 1.25rem',
                    borderRadius: '9999px',
                    border: '1.5px solid #0D3B1E',
                    backgroundColor: 'transparent',
                    color: '#0D3B1E',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    transition: 'background-color 0.2s ease'
                  }}
                >
                  <Phone size={15} />
                  <span>Call Admissions: {schoolInfo.contact.phones[0]}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Header CSS */}
      <style>{`
        .main-header {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 990;
          isolation: isolate;
          transition: all 0.3s ease;
        }
        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.3s ease;
        }
        .header-logo-link {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .header-crest-logo {
          height: 46px;
          width: 46px;
          object-fit: contain;
          display: block;
          flex-shrink: 0;
          transition: height 0.3s ease, width 0.3s ease;
        }
        .main-header.is-scrolled .header-crest-logo {
          height: 42px;
          width: 42px;
        }
        .header-wordmark {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }
        .header-wordmark-main {
          font-family: var(--font-heading);
          font-size: 1.08rem;
          font-weight: 800;
          letter-spacing: 0.03em;
          color: #0D3B1E;
        }
        .header-wordmark-sub {
          font-family: var(--font-heading);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #C8962E;
          margin-top: 0.12rem;
        }
        /* Desktop Floating Glass Island Pill (> 1080px) */
        @media (min-width: 1081px) {
          .main-header {
            background: transparent;
            padding: 0.85rem 0 0.25rem;
            margin-bottom: -86px;
            pointer-events: none;
          }
          .main-header.is-scrolled {
            padding-top: 0.6rem;
          }
          .header-container {
            pointer-events: auto;
            width: 100%;
            max-width: 100%;
            height: 68px;
            padding: 0.5rem 1.5rem;
            border-radius: 9999px;
            background-color: rgba(250, 249, 246, 0.75);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.4);
            box-shadow: 0 12px 32px rgba(6, 34, 11, 0.22), 0 2px 10px rgba(6, 34, 11, 0.1);
            gap: 1.5rem;
          }
          .main-header.is-scrolled .header-container {
            height: 64px;
            background-color: rgba(250, 249, 246, 0.84);
            box-shadow: 0 16px 38px rgba(6, 34, 11, 0.26), 0 2px 12px rgba(6, 34, 11, 0.12);
          }
          .desktop-nav {
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 1;
            gap: clamp(0.85rem, 1.55vw, 1.75rem);
            white-space: nowrap;
          }
          .desktop-nav-link {
            font-family: var(--font-heading);
            font-size: 0.9rem;
            font-weight: 500;
            color: #0D3B1E;
            padding: 0.45rem 0;
            position: relative;
            text-decoration: none;
            white-space: nowrap;
            transition: color 0.2s ease;
          }
          .desktop-nav-link:hover,
          .desktop-nav-link.is-active {
            color: #C8962E;
          }
          .desktop-nav-link.is-active {
            font-weight: 700;
          }
          .desktop-nav-indicator {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 2.5px;
            background-color: #D4AF37;
            border-radius: 9999px;
          }
          .desktop-apply-cta {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.62rem 1.35rem;
            border-radius: 9999px;
            background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
            color: #FFFFFF;
            font-family: var(--font-heading);
            font-size: 0.88rem;
            font-weight: 700;
            text-decoration: none;
            white-space: nowrap;
            flex-shrink: 0;
            box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
            transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
          }
          .desktop-apply-cta:hover {
            background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
            transform: translateY(-1px);
            box-shadow: 0 8px 20px rgba(212, 175, 55, 0.45);
          }
        }
        .top-admissions-pulse {
          display: none;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--yellow-sunshine);
          box-shadow: 0 0 0 0 rgba(242, 202, 82, 0.7);
          animation: admissionsPulse 1.8s infinite;
          flex-shrink: 0;
        }
        @keyframes admissionsPulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.45;
            transform: scale(0.8);
          }
        }
        .mobile-toggle {
          display: none;
          width: 44px;
          height: 44px;
          padding: 0;
          border-radius: 12px;
          background-color: var(--plum-deep);
          border: 1.5px solid rgba(242, 202, 82, 0.48);
          box-shadow: 0 4px 14px rgba(10, 54, 18, 0.18);
          cursor: pointer;
          flex-shrink: 0;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
          transition: background-color 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .mobile-toggle:hover,
        .mobile-toggle:focus-visible {
          border-color: var(--yellow-sunshine);
          box-shadow: 0 6px 18px rgba(10, 54, 18, 0.26), 0 0 0 3px rgba(242, 202, 82, 0.18);
        }
        .mobile-toggle.is-open {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: rgba(13, 59, 30, 0.08);
          border: 1.5px solid rgba(13, 59, 30, 0.22);
          box-shadow: none;
        }
        .mobile-toggle.is-open .signature-line {
          background: #0D3B1E;
        }
        .signature-burger {
          position: relative;
          width: 20px;
          height: 16px;
          display: block;
        }
        .signature-line {
          position: absolute;
          right: 0;
          height: 2px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #DFB54B 0%, #F7DB7A 100%);
          transform-origin: center;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.22s ease,
                      width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .signature-line-top {
          top: 0;
          width: 20px;
        }
        .signature-line-mid {
          top: 7px;
          width: 13px;
        }
        .signature-line-bot {
          top: 14px;
          width: 17px;
        }
        .mobile-toggle.is-open .signature-line-top {
          width: 20px;
          transform: translateY(7px) rotate(45deg);
        }
        .mobile-toggle.is-open .signature-line-mid {
          opacity: 0;
          transform: scaleX(0.2);
        }
        .mobile-toggle.is-open .signature-line-bot {
          width: 20px;
          transform: translateY(-7px) rotate(-45deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .mobile-toggle,
          .signature-line {
            transition-duration: 0.01ms !important;
          }
        }
        @media (max-width: 1080px) {
          .main-header {
            background-color: var(--cream-warm);
            box-shadow: 0 1px 0 rgba(10, 54, 18, 0.06);
          }
          .main-header.is-scrolled {
            box-shadow: 0 8px 24px rgba(10, 54, 18, 0.08);
          }
          .header-container {
            height: 76px;
          }
          .desktop-nav,
          .desktop-apply-cta {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
        }
        @media (max-width: 768px) {
          .top-bar-container {
            padding-top: 0.32rem !important;
            padding-bottom: 0.32rem !important;
            gap: 0.35rem 0.65rem !important;
          }
          .top-admissions-badge {
            padding: 0.16rem 0.52rem !important;
            font-size: 0.65rem !important;
            gap: 0.35rem !important;
          }
          .top-admissions-pulse {
            display: inline-block;
          }
          .top-admissions-sparkle {
            display: none;
          }
          .top-phone-link {
            font-size: 0.72rem !important;
            gap: 0.28rem !important;
          }
          .header-logo-link {
            background: transparent !important;
            box-shadow: none !important;
            border-radius: 0 !important;
          }
          .header-container {
            height: 70px !important;
          }
          .header-crest-logo {
            height: 40px;
            width: 40px;
          }
          .header-wordmark-main {
            font-size: 0.96rem;
          }
          .header-wordmark-sub {
            font-size: 0.56rem;
          }
          .hide-mobile {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .hide-sm {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .header-container {
            height: 64px !important;
          }
          .header-crest-logo {
            height: 36px;
            width: 36px;
          }
          .header-wordmark-main {
            font-size: 0.9rem;
          }
          .header-wordmark-sub {
            font-size: 0.52rem;
          }
        }
        @media (max-width: 360px) {
          .header-crest-logo {
            height: 32px;
            width: 32px;
          }
          .header-wordmark-main {
            font-size: 0.84rem;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
