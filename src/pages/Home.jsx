import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  ArrowRight,
  Sparkles,
  Tv,
  FlaskConical,
  Activity,
  Palette,
  MapPin,
  Calendar,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { schoolInfo, academicPrograms } from '../data/schoolData';
import SectionHeader from '../components/SectionHeader';
import MobileCardCarousel from '../components/MobileCardCarousel';

export const Home = () => {
  const [activeZone, setActiveZone] = useState('academic');
  const videoRef = useRef(null);

  // Guarantee mobile autoplay compliance and responsive playback
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // Autoplay blocked by mobile battery/data saver policy
        });
      }
    }
  }, []);

  const campusZones = [
    {
      id: 'academic',
      title: 'Digital Academic Quad',
      subtitle: 'Smart Classes & Collaborative Studios',
      icon: Tv,
      color: 'var(--coral-vibrant)',
      badge: 'Interactive Learning',
      headline: 'Classrooms Engineered for Active Engagement',
      description:
        'High-definition interactive touchscreens, ergonomic seating, and CBSE-aligned visual media turn abstract concepts into active discovery.',
      stats: [
        { label: 'Interactive Displays', value: '100% Digital' },
        { label: 'Teacher-Student Ratio', value: '1:25 Optimal' },
        { label: 'Air & Natural Light', value: 'Optimized Flow' }
      ],
      features: [
        'Multimedia interactive touchscreens with animated curriculum',
        'Ergonomic, flexible student seating for group collaboration',
        'Dedicated reading nooks and language development corners'
      ]
    },
    {
      id: 'stem',
      title: 'Scientific & IT Workbenches',
      subtitle: 'Physics, Chemistry, Biology & Coding',
      icon: FlaskConical,
      color: 'var(--lavender-soft)',
      badge: 'STEM & Discovery',
      headline: 'Where Scientific Hypotheses Become Real Experience',
      description:
        'Dedicated Physics, Chemistry, and Biology labs paired with a networked computer center for coding, Python, and digital literacy.',
      stats: [
        { label: 'Laboratories', value: 'Composite & IT' },
        { label: 'Safety Protocol', value: 'Strict CBSE Standards' },
        { label: 'Coding Curriculum', value: 'Classes 1–10' }
      ],
      features: [
        'Dedicated physics optics, chemical apparatus & biology specimens',
        'Networked desktop stations with high-speed filtered internet',
        'Robotics & tinkering kits fostering algorithmic problem solving'
      ]
    },
    {
      id: 'athletics',
      title: 'Athletics & Open Arena',
      subtitle: 'Sports Grounds, Track & Yoga Pavilion',
      icon: Activity,
      color: 'var(--yellow-sunshine)',
      badge: 'Physical Vitality',
      headline: 'Building Stamina, Teamwork & Sportsmanship',
      description:
        'Spacious outdoor grounds for daily physical education—spanning football, cricket, basketball, athletics, and morning yoga.',
      stats: [
        { label: 'Open Campus', value: '4,000+ Sq. M' },
        { label: 'Structured Sports', value: 'Daily Program' },
        { label: 'Disciplines', value: '6+ Major Sports' }
      ],
      features: [
        'Dedicated football turf, cricket nets & basketball courts',
        'Standard athletics sprint lanes and long-jump landing pit',
        'Morning yoga, aerobic agility routines & inter-house leagues'
      ]
    },
    {
      id: 'safety',
      title: 'Safety, Care & Transit Hub',
      subtitle: 'GPS Transport, Infirmary & 24/7 CCTV',
      icon: ShieldCheck,
      color: '#1E7A34',
      badge: 'Student Safety',
      headline: 'Uncompromising Child Safety & Care At Every Step',
      description:
        '24/7 CCTV surveillance, verified security staff, a campus first-aid infirmary, and GPS-monitored school buses with female attendants.',
      stats: [
        { label: 'CCTV Coverage', value: '24/7 Active' },
        { label: 'Bus Escorts', value: 'Female Attendants' },
        { label: 'Medical Care', value: 'First-Aid Infirmary' }
      ],
      features: [
        'GPS-tracked school buses covering Hoskote, Budigere & Whitefield',
        'Fire-safety certified infrastructure and emergency exit plans',
        'Trained medical staff and tie-ups with nearby healthcare centers'
      ]
    }
  ];

  const currentZone = campusZones.find((z) => z.id === activeZone) || campusZones[0];
  const CurrentIcon = currentZone.icon;

  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* ==========================================================================
          1. CINEMATIC HERO SECTION
          (Desktop: Edge-to-edge full-width centered background drone video with dark forest green overlay.
           Mobile: Edge-to-edge 16:9 responsive video container with play/pause controls,
           avoiding vertical cropping while preserving the full drone footage without side borders)
          ========================================================================== */}
      <section
        className="hero-section"
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 38px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--plum-deep)',
          color: 'var(--cream-warm)',
          padding: '6.5rem 0 3.75rem',
          overflow: 'hidden'
        }}
      >
        {/* Background Video Container (Direct child of hero-section for edge-to-edge width on desktop & mobile) */}
        <div className="hero-video-container">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/images/school/hero-campus-banner.webp"
            className="hero-main-video"
          >
            <source src="/videos/school-drone.mp4" type="video/mp4" />
          </video>

          {/* Desktop Dark Overlay & Ambient Glows */}
          <div className="hero-desktop-video-backdrop">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(
                  180deg,
                  rgba(6, 34, 11, 0.78) 0%,
                  rgba(10, 54, 18, 0.52) 45%,
                  rgba(6, 34, 11, 0.90) 100%
                )`,
                zIndex: 1
              }}
            />
            {/* Ambient Lighting Orbs */}
            <div className="ambient-glow-coral" style={{ top: '-100px', right: '-100px', zIndex: 1 }} />
            <div className="ambient-glow-lavender" style={{ bottom: '-150px', left: '-150px', zIndex: 1 }} />
          </div>
        </div>

        {/* Soft Radial Contrast Vignette behind Center Hero Text */}
        <div className="hero-center-vignette" aria-hidden="true" />

        {/* Hero Top Content Layer */}
        <div className="container hero-top-content" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '1040px' }}>
          {/* Refined Frosted Glass Admissions Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '1.25rem', display: 'inline-block' }}
          >
            <span className="hero-admissions-pill">
              <Sparkles size={13} color="#F3C669" style={{ flexShrink: 0 }} />
              <span>Admissions Open for Session 2026–2027 · Bengaluru</span>
              <Sparkles size={13} color="#F3C669" style={{ flexShrink: 0 }} />
            </span>
          </motion.div>

          {/* Editorial Serif + Metallic Gold Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="hero-headline"
          >
            <span className="hero-headline-line1">Igniting Curiosity.</span>
            <span className="hero-headline-line2">Inspiring Character.</span>
          </motion.h1>

          {/* Clean Sans-Serif Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hero-subtext"
          >
            A premier CBSE day school in Konadasapura, Bengaluru. Bridging rigorous academic excellence with hands-on discovery from Nursery to Class 10.
          </motion.p>
        </div>

        {/* Hero Bottom Content Layer */}
        <div className="container hero-bottom-content" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>

          {/* Upgraded CTA Button Pair */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hero-buttons-wrapper"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1rem'
            }}
          >
            <Link to="/apply" className="hero-cta-primary">
              <GraduationCap size={19} />
              <span>Apply for Admission 2026–27</span>
            </Link>

            <Link to="/gallery" className="hero-cta-secondary">
              <span>Explore Campus Life</span>
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>

        {/* Option 4: Bottom-Left Anchor Strip + Bottom-Right Scroll Cue */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="hero-bottom-anchor"
        >
          <div className="container hero-bottom-anchor-inner">
            <div className="hero-bottom-stats">
              {[
                { val: '4,000+ Sq. M', label: 'Campus' },
                { val: '1:25', label: 'Ratio' },
                { val: 'Nursery–10', label: 'CBSE' },
                { val: '100%', label: 'Smart' }
              ].map((stat, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="hero-anchor-dot" aria-hidden="true" />}
                  <span className="hero-anchor-stat">
                    <strong>{stat.val}</strong> {stat.label}
                  </span>
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('campus-ecosystem');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hero-scroll-cue"
            >
              <span>Scroll to explore</span>
              <span className="hero-scroll-arrow" aria-hidden="true">↓</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ==========================================================================
          2. SECOND SECTION: INTERACTIVE CAMPUS ECO-SYSTEM
          (Creative redesign: Building photo removed to prevent repetition with
           the drone video; replaced with a dynamic, interactive Campus Navigator)
          ========================================================================== */}
      <section id="campus-ecosystem" className="section-padding section-cream" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <SectionHeader
            badge="4,000+ SQ. METERS OF EXCELLENCE"
            badgeVariant="coral"
            title="An Environment Engineered for Curiosity & Discovery"
            subtitle="Set within Erappa Garden, Konadasapura, our green campus provides secure, distraction-free spaces engineered for academic exploration and active play."
          />

          {/* Interactive Zone Navigator Tabs - Extended 4-Column Horizontal Row */}
          <div
            className="grid-4col campus-zone-tabs"
            style={{
              marginBottom: '2rem'
            }}
          >
            {campusZones.map((zone) => {
              const isActive = zone.id === activeZone;
              const ZoneIcon = zone.icon;
              return (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '1rem 1.15rem',
                    borderRadius: '16px',
                    backgroundColor: isActive ? 'var(--plum-deep)' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : 'var(--text-dark)',
                    border: '2px solid',
                    borderColor: isActive ? zone.color : 'var(--border-light)',
                    boxShadow: isActive ? '0 10px 25px rgba(10, 54, 18, 0.18)' : 'var(--shadow-xs)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.25s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'var(--cream-warm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: isActive ? zone.color : 'var(--plum-deep)'
                    }}
                  >
                    <ZoneIcon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.94rem', fontWeight: 800, lineHeight: 1.25 }}>
                      {zone.title}
                    </div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: isActive ? 'rgba(255, 255, 255, 0.75)' : 'var(--text-muted)',
                        marginTop: '0.15rem'
                      }}
                    >
                      {zone.badge}
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="zoneIndicator"
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '4px',
                        backgroundColor: zone.color
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Feature Stage (Dynamic Reveal) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentZone.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="campus-zone-stage"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-lg)',
                padding: 'clamp(1.5rem, 3.5vw, 3rem)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Subtle Ambient Decorative Corner Accent */}
              <div
                style={{
                  position: 'absolute',
                  top: '-40px',
                  right: '-40px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: currentZone.color,
                  opacity: 0.08,
                  pointerEvents: 'none'
                }}
              />

              <div
                className="editorial-split-reverse"
                style={{
                  gap: 'clamp(1.75rem, 3.5vw, 3rem)',
                  alignItems: 'stretch'
                }}
              >
                {/* Left: Detailed Overview & Highlights */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        backgroundColor: 'var(--cream-warm)',
                        color: 'var(--plum-deep)',
                        border: '1px solid var(--border-medium)',
                        padding: '0.3rem 0.8rem',
                        borderRadius: '50px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <CurrentIcon size={14} color="var(--coral-vibrant)" />
                      <span>{currentZone.badge}</span>
                    </span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      RIA Bengaluru Campus
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.4rem, 2.4vw, 2.1rem)',
                      fontWeight: 800,
                      color: 'var(--text-dark)',
                      lineHeight: 1.25,
                      marginBottom: '1rem',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {currentZone.headline}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-body)',
                      fontSize: '0.98rem',
                      lineHeight: 1.7,
                      marginBottom: '1.5rem'
                    }}
                  >
                    {currentZone.description}
                  </p>

                  {/* Feature Checkpoints */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.75rem' }}>
                    {currentZone.features.map((feat, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                        <CheckCircle2
                          size={18}
                          color="var(--coral-vibrant)"
                          style={{ flexShrink: 0, marginTop: '2px' }}
                        />
                        <span style={{ fontSize: '0.92rem', color: 'var(--text-dark)', fontWeight: 500 }}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                    <Link
                      to="/gallery"
                      className="btn-coral"
                      style={{ padding: '0.75rem 1.45rem', fontSize: '0.9rem' }}
                    >
                      <span>Explore Photo Gallery</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      to="/apply"
                      className="btn-plum"
                      style={{ padding: '0.75rem 1.45rem', fontSize: '0.9rem' }}
                    >
                      <span>Book a Campus Tour</span>
                    </Link>
                  </div>
                </div>

                {/* Right: Key Metric Blocks & Verified Hallmarks */}
                <div
                  style={{
                    backgroundColor: 'var(--cream-warm)',
                    borderRadius: '20px',
                    padding: 'clamp(1.25rem, 3vw, 1.75rem)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                      Infrastructure Standards
                    </span>
                    <span
                      style={{
                        backgroundColor: '#FFFFFF',
                        padding: '0.2rem 0.65rem',
                        borderRadius: '50px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--coral-vibrant)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      CBSE Affiliated
                    </span>
                  </div>

                  {/* 3 Metric Chips */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                    {currentZone.stats.map((st, i) => (
                      <div
                        key={i}
                        style={{
                          backgroundColor: '#FFFFFF',
                          padding: '0.95rem 1.15rem',
                          borderRadius: '12px',
                          border: '1px solid var(--border-light)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.35rem',
                          boxShadow: 'var(--shadow-xs)'
                        }}
                      >
                        <span style={{ fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                          {st.label}
                        </span>
                        <span
                          style={{
                            fontSize: '1.05rem',
                            fontWeight: 800,
                            color: 'var(--plum-deep)',
                            fontFamily: 'var(--font-heading)'
                          }}
                        >
                          {st.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Campus Coordinates & Notice */}
                  <div
                    style={{
                      padding: '0.85rem 1rem',
                      backgroundColor: 'rgba(10, 54, 18, 0.05)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      fontSize: '0.82rem',
                      color: 'var(--text-body)'
                    }}
                  >
                    <MapPin size={18} color="var(--coral-vibrant)" style={{ flexShrink: 0 }} />
                    <div>
                      <strong>Location:</strong> Erappa Garden, Budigere Cross, Konadasapura, Bengaluru – 560049
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ==========================================================================
          2B. ACADEMIC PROGRAMS: NURSERY TO CLASS 10 (CBSE PATHWAY)
          ========================================================================== */}
      <section className="section-padding section-sage" style={{ position: 'relative' }}>
        <div className="container">
          <SectionHeader
            badge="ACADEMIC PATHWAY"
            badgeVariant="yellow"
            title="CBSE Learning Stages: Nursery to Class 10"
            subtitle="Structured, age-appropriate progression combining NEP 2020 experiential learning with CBSE academic rigor."
          />

          <MobileCardCarousel
            className="grid-4col home-programs-grid"
            label="Academic Programs"
          >
            {academicPrograms.map((prog) => (
              <div
                key={prog.id}
                className="card-cream home-program-card"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-light)',
                  borderTop: `4px solid ${prog.color}`
                }}
              >
                <div style={{ height: '175px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={prog.image}
                    alt={prog.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      backgroundColor: 'rgba(10, 54, 18, 0.88)',
                      color: '#F7DB7A',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.7rem',
                      borderRadius: '9999px',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase'
                    }}
                  >
                    {prog.grades}
                  </span>
                </div>

                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--coral-vibrant)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {prog.badge} · {prog.ageGroup}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0, lineHeight: 1.3 }}>
                    {prog.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: 1.55, margin: 0, flex: 1 }}>
                    {prog.description}
                  </p>
                  <Link
                    to="/admissions"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: 'var(--plum-deep)',
                      marginTop: '0.35rem'
                    }}
                  >
                    <span>Eligibility &amp; Admissions</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </MobileCardCarousel>
        </div>
      </section>

      {/* ==========================================================================
          3. FACILITIES SECTION: FULL-WIDTH DEEP FOREST GREEN BAND (4-Col Grid)
          ========================================================================== */}
      <section className="section-padding section-plum" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="ambient-glow-yellow" style={{ top: '-140px', left: '-120px' }} />
        <div className="ambient-glow-coral" style={{ bottom: '-140px', right: '-120px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionHeader
            badge="FOUR PILLARS"
            badgeVariant="yellow"
            light={true}
            title="Designed for Modern, Curious Minds"
            subtitle="Academic rigor balanced with hands-on technological fluencies, sports conditioning, and creative expression."
          />

          <MobileCardCarousel
            className="grid-4col four-pillars-grid"
            label="Campus Pillars"
            theme="dark"
          >
            {[
              {
                num: '01',
                title: 'Smart Classrooms',
                desc: 'Modern smart classroom with interactive digital boards and multimedia touchscreen displays where students actively learn.',
                icon: Tv,
                tag: 'Interactive Tech',
                color: 'var(--coral-vibrant)',
                image: '/images/school/hero-interactive-smartclass.webp'
              },
              {
                num: '02',
                title: 'Scientific STEM Labs',
                desc: 'Students conducting science experiments and hands-on investigation in a properly equipped, modern science laboratory.',
                icon: FlaskConical,
                tag: 'STEM Inquiry',
                color: 'var(--lavender-soft)',
                image: '/images/school/highschool-science-lab.webp'
              },
              {
                num: '03',
                title: 'Athletics & Sports',
                desc: 'Outdoor sports activities, athletic track heats, football, cricket, and physical training on the spacious campus playground.',
                icon: Activity,
                tag: 'Physical Health',
                color: 'var(--yellow-sunshine)',
                image: '/images/school/sports-athletics-field.jpg'
              },
              {
                num: '04',
                title: 'Performing & Fine Arts',
                desc: 'Creative activities including painting, hands-on craft practice, pottery clay sculpting, classical dance, and music.',
                icon: Palette,
                tag: 'Creative Growth',
                color: 'var(--coral-vibrant)',
                image: '/images/school/primary-art-creative.webp'
              }
            ].map((pillar, i) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="card-cream"
                  style={{
                    padding: 0,
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    borderTop: `4px solid ${pillar.color}`
                  }}
                >
                  <div className="pillar-card-media" style={{ height: '210px', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        backgroundColor: 'rgba(10, 54, 18, 0.88)',
                        color: 'var(--cream-warm)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '0.25rem 0.75rem',
                        borderRadius: '50px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        backdropFilter: 'blur(6px)'
                      }}
                    >
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="pillar-card-body" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-muted)', fontFamily: 'var(--font-heading)' }}>
                        {pillar.num}
                      </span>
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--cream-surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-dark)'
                        }}
                      >
                        <IconComp size={17} />
                      </div>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '0.45rem' }}>
                      {pillar.title}
                    </h3>

                    <p style={{ fontSize: '0.88rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.25rem', flex: 1 }}>
                      {pillar.desc}
                    </p>

                    <Link
                      to="/gallery"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        color: 'var(--coral-vibrant)',
                        marginTop: 'auto'
                      }}
                    >
                      <span>Explore in Gallery</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </MobileCardCarousel>
        </div>
      </section>

      {/* ==========================================================================
          4. ADMISSIONS CALL TO ACTION (Wide Editorial 2-Column Feature on Subtle Green Tint)
          ========================================================================== */}
      <section
        className="section-padding section-sage"
        style={{
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="editorial-split-reverse" style={{ alignItems: 'center' }}>
            {/* Left: Editorial Narrative & Direct Desk Strip */}
            <div>
              <span className="badge-coral" style={{ marginBottom: '1rem' }}>
                Admissions Session 2026–2027
              </span>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 2.9rem)',
                  fontWeight: 800,
                  color: 'var(--text-dark)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  marginBottom: '1rem'
                }}
              >
                Give Your Child the Foundation for a Lifetime of Success
              </h2>

              <p
                style={{
                  fontSize: 'clamp(0.98rem, 1.3vw, 1.12rem)',
                  color: 'var(--text-body)',
                  lineHeight: 1.7,
                  marginBottom: '1.75rem',
                  maxWidth: '680px'
                }}
              >
                We invite parents to tour our green campus in Konadasapura, interact with our academic mentors, and inspect our modern smart classrooms in person.
              </p>

              <div
                className="grid-3col home-desk-cards"
                style={{
                  gap: '1rem'
                }}
              >
                <div style={{ backgroundColor: '#FFFFFF', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                    Admissions Desk
                  </div>
                  <strong style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>{schoolInfo.contact.phones[0]}</strong>
                </div>
                <div style={{ backgroundColor: '#FFFFFF', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                    School Office
                  </div>
                  <strong style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>{schoolInfo.contact.phones[1]}</strong>
                </div>
                <div style={{ backgroundColor: '#FFFFFF', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                    Hours
                  </div>
                  <strong style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>{schoolInfo.contact.officeHours}</strong>
                </div>
              </div>
            </div>

            {/* Right: Elevated Dark Green Action Card */}
            <div
              className="card-plum"
              style={{
                padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                borderTop: '4px solid var(--yellow-sunshine)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.15rem'
              }}
            >
              <span className="badge-dark-yellow" style={{ alignSelf: 'flex-start' }}>
                <GraduationCap size={14} />
                <span>Nursery to Class 10 · CBSE</span>
              </span>
              <h3 style={{ fontSize: 'clamp(1.35rem, 2vw, 1.7rem)', fontWeight: 800, color: '#FFFFFF', margin: 0, lineHeight: 1.25 }}>
                Schedule a Visit or Begin Your Application
              </h3>
              <p style={{ color: 'var(--text-light-muted)', fontSize: '0.94rem', lineHeight: 1.65, margin: 0 }}>
                Complete our online admission enquiry in minutes or explore the step-by-step admissions timeline and eligibility guidelines.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.35rem' }}>
                <Link
                  to="/apply"
                  className="btn-coral"
                  style={{ width: '100%', padding: '0.95rem 1.5rem', fontSize: '1rem', justifyContent: 'center' }}
                >
                  <GraduationCap size={19} />
                  <span>Apply Online for 2026–27</span>
                </Link>

                <Link
                  to="/admissions"
                  className="btn-outline-white"
                  style={{ width: '100%', padding: '0.9rem 1.5rem', fontSize: '1rem', justifyContent: 'center' }}
                >
                  <Calendar size={17} />
                  <span>Admissions Process</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Video & Hero Layout CSS */}
      <style>{`
        /* Center Hero Typography, Vignette, Badge & CTA Redesign */
        .hero-center-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(7, 31, 16, 0.65) 0%,
            rgba(7, 31, 16, 0.25) 60%,
            transparent 100%
          );
          z-index: 1;
          pointer-events: none;
        }
        .hero-admissions-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          background: rgba(13, 59, 30, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(212, 175, 55, 0.55);
          color: #F7DB7A;
          padding: 0.42rem 1.1rem;
          border-radius: 9999px;
          font-family: var(--font-heading);
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          line-height: 1.3;
          max-width: 100%;
        }
        .hero-headline {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.35rem, 5.2vw, 4.15rem);
          line-height: 1.12;
          letter-spacing: -0.02em;
          margin: 0 0 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .hero-headline-line1 {
          font-style: italic;
          font-weight: 600;
          color: #FFFFFF;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
        }
        .hero-headline-line2 {
          font-style: normal;
          font-weight: 700;
          background: linear-gradient(90deg, #F5C76B 0%, #D69628 50%, #F5C76B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 4px 18px rgba(0, 0, 0, 0.38));
        }
        .hero-subtext {
          font-family: var(--font-body);
          font-size: clamp(0.96rem, 1.3vw, 1.125rem);
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.65;
          max-width: 672px;
          margin: 1rem auto 1.85rem;
          font-weight: 400;
        }
        .hero-cta-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          padding: 0.9rem 2rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          border: 1px solid rgba(212, 175, 55, 0.55);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.98rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 24px rgba(212, 175, 55, 0.38);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .hero-cta-primary:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          border-color: #C8962E;
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(212, 175, 55, 0.5);
        }
        .hero-cta-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          padding: 0.9rem 1.85rem;
          border-radius: 9999px;
          background-color: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.98rem;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease;
        }
        .hero-cta-secondary:hover {
          background-color: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.55);
          transform: translateY(-2px);
        }

        /* Option 4: Bottom-Left Anchor Strip + Bottom-Right Scroll Cue */
        .hero-bottom-anchor {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 3;
          padding: 2.5rem 0 1.45rem;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.6) 0%,
            rgba(0, 0, 0, 0.25) 55%,
            transparent 100%
          );
        }
        .hero-bottom-anchor-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .hero-bottom-stats {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem 1rem;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.78);
        }
        .hero-anchor-stat strong {
          color: #FFFFFF;
          font-weight: 600;
        }
        .hero-anchor-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #D4AF37;
          flex-shrink: 0;
        }
        .hero-scroll-cue {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: none;
          border: none;
          padding: 0.25rem 0;
          color: rgba(255, 255, 255, 0.82);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .hero-scroll-cue:hover {
          color: #FFFFFF;
        }
        .hero-scroll-arrow {
          display: inline-block;
          animation: heroScrollFloat 1.8s ease-in-out infinite;
        }
        @keyframes heroScrollFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }

        /* Desktop styles: Video acts as centered full-width edge-to-edge backdrop */
        @media (min-width: 769px) {
          .hero-desktop-video-backdrop {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 1;
            pointer-events: none;
          }
          .hero-video-container {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }
          .hero-main-video {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            min-width: 100%;
            min-height: 100%;
            object-fit: cover;
            object-position: center;
            z-index: 0;
          }
        }

        /* Mobile & Tablet styles: Full-bleed background video matching desktop */
        @media (max-width: 768px) {
          .hero-desktop-video-backdrop {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 1;
            pointer-events: none;
          }
          .hero-section {
            padding: 2.25rem 0 1.75rem !important;
            min-height: calc(100vh - 102px) !important;
            min-height: calc(100svh - 102px) !important;
            justify-content: center !important;
          }
          .hero-headline {
            font-size: 2rem !important;
            line-height: 1.2 !important;
            margin-bottom: 0.85rem !important;
          }
          .hero-subtext {
            font-size: 0.95rem !important;
            line-height: 1.55 !important;
            margin-bottom: 1.5rem !important;
          }
          .hero-video-container {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 0;
            background-color: #06220B;
          }
          .hero-main-video {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            min-width: 100%;
            min-height: 100%;
            object-fit: cover;
            object-position: center;
            z-index: 0;
            display: block;
          }
          .hero-buttons-wrapper {
            margin-bottom: 1.75rem !important;
          }
          .hero-bottom-anchor {
            position: relative;
            padding: 1.25rem 0 0;
            background: none;
          }
          .hero-bottom-anchor-inner {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.75rem;
          }
          .hero-bottom-stats {
            justify-content: center;
            gap: 0.4rem 0.75rem;
            font-size: 0.76rem;
          }
        }

        @media (max-width: 767px) {
          .campus-zone-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
            margin-bottom: 1.25rem !important;
          }
          .campus-zone-tabs button {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.5rem !important;
            padding: 0.85rem !important;
            border-radius: 14px !important;
          }
          .campus-zone-stage {
            border-radius: 18px !important;
            padding: 1.15rem !important;
          }
          .four-pillars-grid {
            gap: 1rem !important;
          }
          .pillar-card-media {
            height: 175px !important;
          }
          .pillar-card-body {
            padding: 1.15rem !important;
          }
          .home-desk-cards {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
          }
          .home-desk-cards > div:last-child {
            grid-column: span 2;
          }
        }

        @media (max-width: 480px) {
          .hero-section {
            min-height: calc(100vh - 96px) !important;
            min-height: calc(100svh - 96px) !important;
          }
          .hero-headline {
            font-size: 1.75rem !important;
          }
          .hero-buttons-wrapper {
            flex-direction: column !important;
            width: 100%;
          }
          .hero-buttons-wrapper a {
            width: 100% !important;
            text-align: center;
            justify-content: center;
          }
        }

      `}</style>
    </div>
  );
};

export default Home;
