import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const SubpageHero = ({
  pageLabel,
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
  quickFacts = [],
  children
}) => {
  return (
    <section className="ria-subhero">
      {/* Layered Atmospheric Gold Radial Glow + Subtle Noise Texture */}
      <div className="ria-subhero-glow" aria-hidden="true" />
      <div className="ria-subhero-texture" aria-hidden="true" />

      {/* Centered Low-Opacity Official RIA Crest Watermark (Inline Vector SVG) */}
      <div className="ria-subhero-crest-wrap" aria-hidden="true">
        <svg
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="ria-subhero-crest-svg"
        >
          <defs>
            <path
              id="ria-crest-top-arc"
              d="M 74 200 A 126 126 0 1 1 326 200"
            />
            <path
              id="ria-crest-bottom-arc"
              d="M 92 222 A 110 110 0 0 0 308 222"
            />
          </defs>

          {/* Symmetrical Outer Laurel Wreath (Left & Right Branches) */}
          {[-68, -50, -32, -14, 4, 22, 40, 58, 76].map((deg, idx) => (
            <g key={`lw-l-${idx}`} transform={`rotate(${deg} 200 200)`}>
              <path
                d="M 32 200 C 20 186 24 170 40 168 C 44 182 40 194 32 200 Z"
                fill="#D4AF37"
              />
            </g>
          ))}
          {[-68, -50, -32, -14, 4, 22, 40, 58, 76].map((deg, idx) => (
            <g key={`lw-r-${idx}`} transform={`rotate(${-deg} 200 200)`}>
              <path
                d="M 368 200 C 380 186 376 170 360 168 C 356 182 360 194 368 200 Z"
                fill="#D4AF37"
              />
            </g>
          ))}
          <circle cx="200" cy="364" r="5" fill="#D4AF37" />
          <circle cx="183" cy="361" r="3.5" fill="#D4AF37" />
          <circle cx="217" cy="361" r="3.5" fill="#D4AF37" />

          {/* Dual Concentric Circular Seal Rings */}
          <circle cx="200" cy="200" r="148" stroke="#D4AF37" strokeWidth="2.5" />
          <circle cx="200" cy="200" r="140" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="200" cy="200" r="102" stroke="#D4AF37" strokeWidth="2" />
          <circle cx="200" cy="200" r="95" stroke="#D4AF37" strokeWidth="1" />

          {/* Circular Serif Lettering + Decorative Star Divider Glyphs */}
          <text
            fill="#D4AF37"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="16.5"
            fontWeight="700"
            letterSpacing="3.4"
          >
            <textPath href="#ria-crest-top-arc" startOffset="50%" textAnchor="middle">
              ✦ RAINBOW INNOVATIVE ACADEMY ✦
            </textPath>
          </text>

          <text
            fill="#D4AF37"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="14"
            fontWeight="700"
            letterSpacing="4"
          >
            <textPath href="#ria-crest-bottom-arc" startOffset="50%" textAnchor="middle">
              ESTD. 2019
            </textPath>
          </text>

          {/* Center Medallion: Radiating Sunburst / Star Illumination Motif */}
          <g stroke="#D4AF37" strokeWidth="2.2" strokeLinecap="round">
            <line x1="200" y1="126" x2="200" y2="142" />
            <line x1="176" y1="133" x2="184" y2="147" />
            <line x1="224" y1="133" x2="216" y2="147" />
            <line x1="158" y1="149" x2="171" y2="158" />
            <line x1="242" y1="149" x2="229" y2="158" />
          </g>
          <path
            d="M 200 144 L 204.5 156 L 217 160.5 L 204.5 165 L 200 177 L 195.5 165 L 183 160.5 L 195.5 156 Z"
            fill="#D4AF37"
          />

          {/* Center Medallion: Open Book of Learning */}
          <path
            d="M 146 184 C 164 178 184 180 200 190 C 216 180 236 178 254 184 L 254 236 C 236 230 216 232 200 242 C 184 232 164 230 146 236 Z"
            stroke="#D4AF37"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line x1="200" y1="190" x2="200" y2="242" stroke="#D4AF37" strokeWidth="2.5" />
          <path d="M 160 198 C 172 195 184 196 192 201" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M 160 212 C 172 209 184 210 192 215" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M 240 198 C 228 195 216 196 208 201" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
          <path d="M 240 212 C 228 209 216 210 208 215" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Desktop Corner Botanical Filigree Flourishes */}
      <svg
        className="ria-subhero-corner is-bl"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 168C48 164 82 146 108 118C134 90 152 54 158 14"
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M36 164C42 138 56 116 78 102C60 124 54 144 56 164Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
        <path
          d="M78 134C88 110 108 92 132 82C112 104 102 122 98 142Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
        <path
          d="M118 96C128 74 144 58 164 48C148 68 138 86 132 104Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
      </svg>

      <svg
        className="ria-subhero-corner is-br"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M168 168C132 164 98 146 72 118C46 90 28 54 22 14"
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M144 164C138 138 124 116 102 102C120 124 126 144 124 164Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
        <path
          d="M102 134C92 110 72 92 48 82C68 104 78 122 82 142Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
        <path
          d="M62 96C52 74 36 58 16 48C32 68 42 86 48 104Z"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
      </svg>

      {/* Main Centered Editorial Content Stack */}
      <div className="ria-subhero-inner">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="ria-subhero-breadcrumb">
          <Link to="/" className="ria-subhero-crumb-link">
            Home
          </Link>
          <span className="ria-subhero-crumb-sep" aria-hidden="true">
            /
          </span>
          <span className="ria-subhero-crumb-current">{pageLabel}</span>
        </nav>

        {/* Ornamental Eyebrow Pill Flanked by Tapered Gold Hairlines */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="ria-subhero-eyebrow-row"
        >
          <span className="ria-subhero-hairline is-left" aria-hidden="true" />
          <span className="ria-subhero-eyebrow-pill">
            <span aria-hidden="true">✦</span>
            <span>{eyebrow}</span>
            <span aria-hidden="true">✦</span>
          </span>
          <span className="ria-subhero-hairline is-right" aria-hidden="true" />
        </motion.div>

        {/* Two-Tone Editorial Serif Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.06 }}
          className="ria-subhero-title"
        >
          <span className="ria-subhero-title-lead">{titleLead} </span>
          <span className="ria-subhero-title-accent">{titleAccent}</span>
        </motion.h1>

        {/* Balanced Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12 }}
            className="ria-subhero-subtitle"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Compact Page-Specific Quick-Fact Pills */}
        {quickFacts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18 }}
            className="ria-subhero-facts"
          >
            {quickFacts.map((fact, idx) => (
              <span key={idx} className="ria-subhero-fact-pill">
                {fact}
              </span>
            ))}
          </motion.div>
        )}

        {children && <div className="ria-subhero-actions">{children}</div>}
      </div>

      {/* Soft Curved Warm Alabaster Bottom Transition */}
      <div className="ria-subhero-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          className="ria-subhero-wave-svg"
        >
          <path
            d="M0 10C360 54 1080 54 1440 10V56H0V10Z"
            fill="#FAF9F6"
          />
          <path
            d="M0 10C360 54 1080 54 1440 10"
            stroke="#D4AF37"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
};

export default SubpageHero;
