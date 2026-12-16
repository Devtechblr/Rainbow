import React from 'react';

/**
 * Official Rainbow Innovative Academy Crest + Crisp Native Editorial Typography Lockup.
 * @param {'light' | 'dark'} variant - 'light' for light/frosted surfaces (Navbar), 'dark' for deep forest green surfaces (Footer)
 */
export const SchoolLogo = ({ variant = 'light', className = '' }) => {
  const isDark = variant === 'dark';

  return (
    <span className={`ria-logo-lockup ${isDark ? 'is-dark' : 'is-light'} ${className}`}>
      <img
        src="/images/school/ria-official-crest.png"
        alt=""
        aria-hidden="true"
        className="ria-logo-crest"
      />

      <span className="ria-logo-text-col">
        <span className="ria-logo-title">RAINBOW</span>
        <span className="ria-logo-subtitle">INNOVATIVE ACADEMY</span>
      </span>

      <style>{`
        .ria-logo-lockup {
          display: inline-flex;
          align-items: center;
          gap: 0.72rem;
          user-select: none;
          text-decoration: none;
          transition: transform 0.22s ease;
        }
        .header-logo-link:hover .ria-logo-lockup,
        .ria-footer-logo-link:hover .ria-logo-lockup {
          transform: scale(1.02);
        }
        .ria-logo-crest {
          height: 50px;
          width: auto;
          object-fit: contain;
          flex-shrink: 0;
          display: block;
          transition: height 0.25s ease;
        }
        .main-header.is-scrolled .ria-logo-crest {
          height: 45px;
        }
        .ria-logo-text-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
          line-height: 1;
        }
        .ria-logo-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 0.06em;
          line-height: 1;
          color: #0D3B1E;
        }
        .ria-logo-subtitle {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.62rem;
          letter-spacing: 0.18em;
          line-height: 1;
          margin-top: 0.28rem;
          color: #B8860B;
        }
        .ria-logo-lockup.is-dark .ria-logo-title {
          color: #FFFFFF;
        }
        .ria-logo-lockup.is-dark .ria-logo-subtitle {
          color: #F3C669;
        }
        @media (max-width: 768px) {
          .ria-logo-lockup {
            gap: 0.58rem;
          }
          .ria-logo-crest {
            height: 44px;
          }
          .ria-logo-title {
            font-size: 1.08rem;
          }
          .ria-logo-subtitle {
            font-size: 0.54rem;
            letter-spacing: 0.15em;
          }
        }
        @media (max-width: 420px) {
          .ria-logo-crest {
            height: 38px;
          }
          .ria-logo-title {
            font-size: 0.98rem;
          }
          .ria-logo-subtitle {
            font-size: 0.5rem;
            letter-spacing: 0.13em;
          }
        }
      `}</style>
    </span>
  );
};

export default SchoolLogo;
