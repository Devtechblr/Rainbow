import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Calendar,
  Building2,
  Users,
  Compass,
  Heart,
  Lightbulb,
  BookOpen,
  Quote,
  ChevronRight,
  ChevronLeft,
  HeartHandshake,
  RotateCw,
  Trophy,
  Leaf,
  Star
} from 'lucide-react';
import {
  schoolInfo,
  leadership,
  visionMission,
  schoolMilestones
} from '../data/schoolData';
import SectionHeader from '../components/SectionHeader';
import MobileCardCarousel from '../components/MobileCardCarousel';

export const AboutUs = () => {
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState(schoolMilestones.length - 1);
  const [activePrincipleIndex, setActivePrincipleIndex] = useState(0);
  const [flippedLeaderCards, setFlippedLeaderCards] = useState({ 0: false, 1: false });
  const milestonesTrackRef = useRef(null);

  const toggleLeaderCard = (idx) => {
    setFlippedLeaderCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  useEffect(() => {
    const track = milestonesTrackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth) return;
    const activeCard = track.children[activeMilestoneIndex];
    if (!activeCard) return;
    const targetLeft = activeCard.offsetLeft - (track.clientWidth - activeCard.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeMilestoneIndex]);

  // Logo-inspired palette mapping for the 5 milestones
  const rainbowColors = [
    { name: 'Burnished-Gold', hex: '#C8962E', glow: 'rgba(196, 125, 20, 0.35)' },
    { name: 'Amber-Gold', hex: '#D99B26', glow: 'rgba(217, 155, 38, 0.35)' },
    { name: 'Emerald-Forest', hex: '#1B6B2E', glow: 'rgba(27, 107, 46, 0.35)' },
    { name: 'Leaf-Green', hex: '#2A8C40', glow: 'rgba(42, 140, 64, 0.35)' },
    { name: 'Antique-Gold', hex: '#B47212', glow: 'rgba(180, 114, 18, 0.35)' }
  ];

  const principleIcons = [Heart, BookOpen, Compass, Lightbulb, ShieldCheck];

  const enrichedPrinciples = [
    {
      title: visionMission.coreValues[0].title,
      description: visionMission.coreValues[0].description,
      tag: 'Values & Community Culture',
      pillars: [
        { label: 'Inclusive Culture', icon: Heart },
        { label: 'Mutual Respect & Belonging', icon: HeartHandshake },
        { label: 'Peer Mentorship', icon: Sparkles }
      ],
      quote: 'Kindness, inclusion, and belonging for every child.',
      image: '/images/school/community-service-initiative.webp',
      caption: 'Students collaborating during peer-led mentoring and inclusive community activities.'
    },
    {
      title: visionMission.coreValues[1].title,
      description: visionMission.coreValues[1].description,
      tag: 'CBSE Curriculum & Mastery',
      pillars: [
        { label: 'Conceptual Clarity', icon: BookOpen },
        { label: '1:25 Personalized Focus', icon: Users },
        { label: 'Olympiad Readiness', icon: Award }
      ],
      quote: 'Nurturing disciplined inquiry and intellectual rigor from foundational years.',
      image: '/images/school/highschool-study-group.webp',
      caption: 'Focused collaborative learning and conceptual mentoring across CBSE stages.'
    },
    {
      title: visionMission.coreValues[2].title,
      description: visionMission.coreValues[2].description,
      tag: 'Sports, Arts & Life Skills',
      pillars: [
        { label: 'Athletics & Yoga', icon: Trophy },
        { label: 'Performing & Visual Arts', icon: Star },
        { label: 'Emotional Resilience', icon: Heart }
      ],
      quote: 'Balancing classroom achievement with physical vitality and creative expression.',
      image: '/images/school/sports-athletics-field.jpg',
      caption: 'Students building teamwork, stamina, and confidence on the campus sports grounds.'
    },
    {
      title: visionMission.coreValues[3].title,
      description: visionMission.coreValues[3].description,
      tag: 'STEM, Coding & Discovery',
      pillars: [
        { label: 'Hands-On STEM Labs', icon: Lightbulb },
        { label: 'Design Thinking', icon: Compass },
        { label: 'Digital Fluency', icon: Sparkles }
      ],
      quote: 'Encouraging every learner to question, experiment, and build future-ready skills.',
      image: '/images/school/primary-science-experiment.webp',
      caption: 'Curiosity-driven hands-on science discovery in our campus laboratories.'
    },
    {
      title: visionMission.coreValues[4].title,
      description: visionMission.coreValues[4].description,
      tag: 'Ethical Leadership',
      pillars: [
        { label: 'Student Governance', icon: ShieldCheck },
        { label: 'Civic Responsibility', icon: Leaf },
        { label: 'Honesty & Honor', icon: CheckCircle2 }
      ],
      quote: 'Shaping principled young citizens who lead with courage and conscience.',
      image: '/images/school/student-assembly-presentation.webp',
      caption: 'Developing poise, accountability, and civic leadership at morning assemblies.'
    }
  ];

  const activePrinciple = enrichedPrinciples[activePrincipleIndex] || enrichedPrinciples[0];
  const nextPrincipleIndex = (activePrincipleIndex + 1) % enrichedPrinciples.length;
  const nextPrinciple = enrichedPrinciples[nextPrincipleIndex];

  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* ==========================================================================
          1. CINEMATIC HERO (Deep Plum #21162E)
          ========================================================================== */}
      <section
        className="section-plum about-hero-section"
        style={{
          padding: '5.5rem 0 2.75rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="ambient-glow-coral" style={{ top: '-180px', right: '-120px' }} />
        <div className="ambient-glow-lavender" style={{ bottom: '-150px', left: '-150px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1.25rem', display: 'inline-block' }}
          >
            <span className="badge-dark-lavender">
              <Sparkles size={14} color="var(--lavender-soft)" />
              <span>Estd. {schoolInfo.established} · RIA Educational Trust</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="editorial-hero-title"
          >
            <span className="editorial-hero-lead">Nurturing Inquiring Minds &amp;</span>
            <span className="editorial-hero-accent">Compassionate Leaders</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              color: 'var(--text-light-muted)',
              fontSize: '1.15rem',
              lineHeight: 1.7,
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            An inspiring educational journey in Konadasapura, Bengaluru. Bridging rigorous CBSE academic standards with scientific curiosity, character building, and joyful discovery.
          </motion.p>
        </div>
      </section>

      {/* ==========================================================================
          2. BALANCED MISSION & VISION SECTION (Warm Cream, Extended Horizontal 2-Col)
          ========================================================================== */}
      <section className="section-padding section-cream">
        <div className="container">
          <SectionHeader
            badge="PURPOSE & DESTINY"
            badgeVariant="coral"
            title="Our Vision & Mission"
            subtitle="The enduring philosophical anchors guiding every program, teacher mentorship, and campus interaction."
          />

          <div
            className="grid-2col"
            style={{
              alignItems: 'stretch'
            }}
          >
            {/* Vision Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="about-vision-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: 'clamp(1.35rem, 3.5vw, 2.75rem)',
                borderTop: '6px solid var(--coral-vibrant)',
                borderLeft: '1px solid var(--border-light)',
                borderRight: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(196, 125, 20, 0.08)',
                  pointerEvents: 'none'
                }}
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(196, 125, 20, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--coral-vibrant)'
                    }}
                  >
                    <Eye size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', fontWeight: 800, margin: 0, letterSpacing: '-0.015em' }}>
                    Our Vision
                  </h3>
                </div>

                <p
                  style={{
                    color: 'var(--text-body)',
                    fontSize: '1.04rem',
                    lineHeight: 1.75,
                    margin: 0,
                    paddingLeft: '1.15rem',
                    borderLeft: '3px solid var(--coral-vibrant)'
                  }}
                >
                  {visionMission.vision}
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="about-vision-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: 'clamp(1.35rem, 3.5vw, 2.75rem)',
                borderTop: '6px solid var(--lavender-soft)',
                borderLeft: '1px solid var(--border-light)',
                borderRight: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(242, 202, 82, 0.14)',
                  pointerEvents: 'none'
                }}
              />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(242, 202, 82, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--plum-deep)'
                    }}
                  >
                    <Target size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--text-dark)', fontWeight: 800, margin: 0, letterSpacing: '-0.015em' }}>
                    Our Mission
                  </h3>
                </div>

                <p
                  style={{
                    color: 'var(--text-body)',
                    fontSize: '1.04rem',
                    lineHeight: 1.75,
                    margin: 0,
                    paddingLeft: '1.15rem',
                    borderLeft: '3px solid var(--lavender-soft)'
                  }}
                >
                  {visionMission.mission}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          3. SCHOOL HISTORY TIMELINE — EXTENDED 5-COL MILESTONE BAR (Subtle Green Tint)
          ========================================================================== */}
      <section className="section-padding section-sage" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container">
          <SectionHeader
            badge="RAINBOW JOURNEY"
            badgeVariant="yellow"
            title="The Rainbow Arc of Our History"
            subtitle="Tracing the vibrant arc of milestones that built Rainbow Innovative Academy into an elite CBSE institution in Bengaluru."
          />

          {/* Rainbow Arc Flow Graphic */}
          <div style={{ position: 'relative', margin: '1.25rem auto 2rem' }}>
            {/* Curved Spectral Gradient Ribbon */}
            <div
              style={{
                height: '8px',
                borderRadius: '50px',
                background: 'linear-gradient(90deg, #C8962E 0%, #F2CA52 35%, #2A8C40 70%, #0A3612 100%)',
                boxShadow: '0 4px 20px rgba(196, 125, 20, 0.35)',
                marginBottom: '1.75rem',
                position: 'relative'
              }}
            >
              {/* Floating Spectral Pulses */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50px',
                  background: 'linear-gradient(90deg, rgba(255,255,255,0.8), transparent, rgba(255,255,255,0.8))',
                  opacity: 0.6
                }}
              />
            </div>

            {/* Extended 5-Column Milestone Selector Track */}
            <div className="ria-mobile-scroll-box">
              <div ref={milestonesTrackRef} className="grid-5col about-milestones-grid" style={{ flex: 1, minWidth: 0 }}>
                {schoolMilestones.map((m, idx) => {
                  const isActive = activeMilestoneIndex === idx;
                  const activeGold = '#D99B26';
                  const activeGoldGlow = 'rgba(217, 155, 38, 0.35)';
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveMilestoneIndex(idx)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1.25rem 1rem',
                        borderRadius: '18px',
                        backgroundColor: isActive ? 'var(--plum-deep)' : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : 'var(--text-dark)',
                        border: '2px solid',
                        borderColor: isActive ? activeGold : 'var(--border-light)',
                        boxShadow: isActive
                          ? `0 12px 28px ${activeGoldGlow}`
                          : 'var(--shadow-xs)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                    >
                      {/* Top Gold Indicator */}
                      <div
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: activeGold,
                          boxShadow: `0 0 10px ${activeGold}`,
                          marginBottom: '0.65rem'
                        }}
                      />

                      <span
                        style={{
                          fontSize: '1.35rem',
                          fontWeight: 800,
                          fontFamily: 'var(--font-heading)',
                          color: isActive ? '#FFFFFF' : 'var(--plum-deep)'
                        }}
                      >
                        {m.year}
                      </span>

                      <span
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: isActive ? activeGold : 'var(--text-muted)',
                          textAlign: 'center',
                          lineHeight: 1.3,
                          marginTop: '0.25rem'
                        }}
                      >
                        {m.title}
                      </span>

                      {isActive && (
                        <motion.div
                          layoutId="rainbowActivePill"
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            backgroundColor: activeGold
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (milestonesTrackRef.current) {
                    milestonesTrackRef.current.scrollBy({ left: 220, behavior: 'smooth' });
                  }
                }}
                className="ria-mobile-scroll-arrow"
                aria-label="Scroll milestones right"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Active Milestone Card (Interactive Spotlight) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestoneIndex}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: 'clamp(1.35rem, 3.5vw, 3rem)',
                border: '1px solid var(--border-light)',
                borderLeft: `8px solid ${rainbowColors[activeMilestoneIndex % rainbowColors.length].hex}`,
                boxShadow: 'var(--shadow-lg)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-50px',
                  right: '-50px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: rainbowColors[activeMilestoneIndex % rainbowColors.length].hex,
                  opacity: 0.08,
                  pointerEvents: 'none'
                }}
              />

              <div className="editorial-split" style={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        backgroundColor: rainbowColors[activeMilestoneIndex % rainbowColors.length].hex,
                        color: '#FFFFFF',
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        padding: '0.35rem 0.95rem',
                        borderRadius: '50px',
                        letterSpacing: '0.04em'
                      }}
                    >
                      Year {schoolMilestones[activeMilestoneIndex].year}
                    </span>

                    <span
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                        backgroundColor: 'var(--cream-warm)',
                        padding: '0.3rem 0.75rem',
                        borderRadius: '50px'
                      }}
                    >
                      Milestone {activeMilestoneIndex + 1} of {schoolMilestones.length}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)',
                      fontWeight: 800,
                      color: 'var(--text-dark)',
                      lineHeight: 1.22,
                      marginBottom: 0,
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {schoolMilestones[activeMilestoneIndex].title}
                  </h3>
                </div>

                <div>
                  <p
                    style={{
                      color: 'var(--text-body)',
                      fontSize: '1.05rem',
                      lineHeight: 1.8,
                      marginBottom: '1.5rem'
                    }}
                  >
                    {schoolMilestones[activeMilestoneIndex].description}
                  </p>

                  {/* Milestone Key Highlights Strip */}
                  <div
                    style={{
                      padding: '1rem 1.35rem',
                      backgroundColor: 'var(--cream-warm)',
                      borderRadius: '16px',
                      border: '1px solid var(--border-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Award size={20} color={rainbowColors[activeMilestoneIndex % rainbowColors.length].hex} />
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                        Official Rainbow Innovative Academy Archive
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {activeMilestoneIndex > 0 && (
                        <button
                          onClick={() => setActiveMilestoneIndex((prev) => prev - 1)}
                          style={{
                            padding: '0.45rem 1rem',
                            borderRadius: '8px',
                            backgroundColor: '#FFFFFF',
                            border: '1px solid var(--border-medium)',
                            color: 'var(--text-dark)',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Previous
                        </button>
                      )}
                      {activeMilestoneIndex < schoolMilestones.length - 1 && (
                        <button
                          onClick={() => setActiveMilestoneIndex((prev) => prev + 1)}
                          style={{
                            padding: '0.45rem 1rem',
                            borderRadius: '8px',
                            backgroundColor: 'var(--plum-deep)',
                            border: 'none',
                            color: '#FFFFFF',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: 'pointer'
                          }}
                        >
                          Next Milestone
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ==========================================================================
          4. FIVE PRINCIPLES GUIDING RIA — ORNATE EDITORIAL COMPASS & CARD SPLIT
          ========================================================================== */}
      <section className="ria-compass-section">
        <div className="ria-compass-outer-frame">
          {/* Corner Botanical Filigree Watermarks (opacity 0.07) */}
          <svg
            className="ria-botanical-watermark is-tr"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M210 10C150 25 110 70 95 130M185 35C155 42 135 65 128 92M160 60C138 68 122 86 118 108M195 70C170 72 150 88 142 110M150 22C145 48 130 68 108 78M118 45C116 68 105 88 86 98"
              stroke="#C8962E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="170" cy="48" r="4" stroke="#C8962E" strokeWidth="1.5" />
            <circle cx="135" cy="84" r="3" stroke="#C8962E" strokeWidth="1.5" />
          </svg>
          <svg
            className="ria-botanical-watermark is-bl"
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 210C70 195 110 150 125 90M35 185C65 178 85 155 92 128M60 160C82 152 98 134 102 112M25 150C50 148 70 132 78 110M70 198C75 172 90 152 112 142M102 175C104 152 115 132 134 122"
              stroke="#C8962E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="50" cy="172" r="4" stroke="#C8962E" strokeWidth="1.5" />
            <circle cx="85" cy="136" r="3" stroke="#C8962E" strokeWidth="1.5" />
          </svg>

          <div className="container ria-compass-inner">
            {/* Center-Aligned Header */}
            <div className="ria-compass-header">
              <span className="ria-compass-pill">
                <Sparkles size={13} color="#D4AF37" />
                <span>OUR CORE TENETS</span>
                <Sparkles size={13} color="#D4AF37" />
              </span>

              <h2 className="ria-compass-title">
                <span>The 5 Principles </span>
                <span className="ria-compass-title-gold">Guiding RIA</span>
              </h2>

              <p className="ria-compass-subtitle">
                The enduring educational philosophy instilled across all academic, sporting, and leadership programs.
              </p>

              <div className="ria-header-divider" aria-hidden="true" />
            </div>

            {/* 5/7 Architectural Split */}
            <div className="ria-compass-grid">
              {/* Left Column: Intricate Astrolabe / Guiding Compass */}
              <div className="ria-compass-wrap">
                <div className="ria-compass-dial" role="tablist" aria-label="5 Principles Guiding RIA">
                  {/* Concentric SVG Astrolabe Rings, Degree Ticks, 8 Star Rays & Circular Text */}
                  <svg className="ria-astrolabe-svg" viewBox="0 0 400 400" aria-hidden="true">
                    <defs>
                      <path
                        id="riaCompassTextPath"
                        d="M 200, 322 a 122,122 0 1,1 0,-244 a 122,122 0 1,1 0,244"
                      />
                    </defs>

                    {/* Double Metallic Gold Outer Ring */}
                    <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(212, 175, 55, 0.55)" strokeWidth="2" />
                    <circle cx="200" cy="200" r="158" fill="none" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />

                    {/* 36 Radial Degree Tick Marks */}
                    {Array.from({ length: 36 }).map((_, tIdx) => {
                      const angle = (tIdx * 10 * Math.PI) / 180;
                      const r1 = tIdx % 3 === 0 ? 156 : 161;
                      const r2 = 168;
                      return (
                        <line
                          key={tIdx}
                          x1={200 + r1 * Math.cos(angle)}
                          y1={200 + r1 * Math.sin(angle)}
                          x2={200 + r2 * Math.cos(angle)}
                          y2={200 + r2 * Math.sin(angle)}
                          stroke="rgba(212, 175, 55, 0.55)"
                          strokeWidth={tIdx % 3 === 0 ? '1.5' : '0.8'}
                        />
                      );
                    })}

                    {/* 8 Subtle Compass Star Rays */}
                    {Array.from({ length: 8 }).map((_, rIdx) => {
                      const angle = (rIdx * 45 * Math.PI) / 180;
                      return (
                        <line
                          key={rIdx}
                          x1={200 + 54 * Math.cos(angle)}
                          y1={200 + 54 * Math.sin(angle)}
                          x2={200 + 138 * Math.cos(angle)}
                          y2={200 + 138 * Math.sin(angle)}
                          stroke="rgba(13, 59, 30, 0.08)"
                          strokeWidth="1"
                          strokeDasharray="3 4"
                        />
                      );
                    })}

                    {/* Inner Circular Text Track */}
                    <circle cx="200" cy="200" r="106" fill="none" stroke="rgba(212, 175, 55, 0.35)" strokeWidth="1" strokeDasharray="4 4" />
                    <text
                      fill="rgba(13, 59, 30, 0.52)"
                      fontSize="8.2"
                      fontWeight="700"
                      letterSpacing="2.2"
                    >
                      <textPath href="#riaCompassTextPath" startOffset="50%" textAnchor="middle">
                        GUIDING PRINCIPLES • CHARACTER • EXCELLENCE • COMMUNITY
                      </textPath>
                    </text>
                  </svg>

                  {/* Rotating Gold Compass Needle */}
                  <div
                    className="ria-compass-needle"
                    aria-hidden="true"
                    style={{ transform: `rotate(${activePrincipleIndex * 72}deg)` }}
                  >
                    <span className="ria-compass-needle-tip" />
                  </div>

                  {/* Center Crest Medallion */}
                  <div className="ria-compass-hub">
                    <div className="ria-compass-hub-inner">
                      <img
                        src="/images/school/ria-crest.svg"
                        alt=""
                        aria-hidden="true"
                        className="ria-compass-crest"
                      />
                      <span className="ria-compass-hub-label">RIA</span>
                      <span className="ria-compass-hub-estd">ESTD. 2019</span>
                    </div>
                  </div>

                  {/* 5 Satellite Nodes with External Labels */}
                  {enrichedPrinciples.map((p, i) => {
                    const isActive = activePrincipleIndex === i;
                    const IconComp = principleIcons[i] || Lightbulb;
                    const angleRad = ((-90 + i * 72) * Math.PI) / 180;
                    const radiusPct = 42;
                    const leftPct = 50 + radiusPct * Math.cos(angleRad);
                    const topPct = 50 + radiusPct * Math.sin(angleRad);
                    const labelPosClass =
                      i === 0
                        ? 'pos-top'
                        : i === 1
                        ? 'pos-tr'
                        : i === 2
                        ? 'pos-br'
                        : i === 3
                        ? 'pos-bl'
                        : 'pos-tl';

                    return (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Principle 0${i + 1}: ${p.title}`}
                        onClick={() => setActivePrincipleIndex(i)}
                        className={`ria-compass-node ${isActive ? 'is-active' : ''}`}
                        style={{
                          left: `${leftPct}%`,
                          top: `${topPct}%`
                        }}
                      >
                        <IconComp size={16} />
                        <span className="ria-compass-node-num">0{i + 1}</span>
                        <span className={`ria-compass-ext-label ${labelPosClass}`}>
                          0{i + 1} {p.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Richly Layered Featured Principle Card */}
              <div className="ria-compass-right">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePrincipleIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="ria-principle-spotlight"
                  >
                    {/* Ornamental Inner Gold Hairline Frame */}
                    <div className="ria-spot-inner-frame" aria-hidden="true" />

                    {/* Top Metadata Row */}
                    <div className="ria-principle-spot-top">
                      <div className="ria-spot-badges">
                        <span className="ria-principle-badge">
                          PRINCIPLE 0{activePrincipleIndex + 1} OF 05
                        </span>
                        <span className="ria-principle-tag-pill">
                          {activePrinciple.tag}
                        </span>
                      </div>
                      <span className="ria-principle-num-ghost">
                        0{activePrincipleIndex + 1}
                      </span>
                    </div>

                    {/* 2-Column Internal Split (Text Left, Framed Photo Right) */}
                    <div className="ria-spot-split">
                      <div className="ria-spot-text-col">
                        <h3 className="ria-principle-spot-title">
                          <span className="ria-title-quote">“</span>
                          <span> {activePrinciple.title} </span>
                          <span className="ria-title-quote">”</span>
                        </h3>

                        <p className="ria-principle-spot-desc">
                          {activePrinciple.description}
                        </p>

                        {/* 3 Key Pillar Badges */}
                        <div className="ria-pillar-badges">
                          {activePrinciple.pillars.map((pil, pIdx) => {
                            const PilIcon = pil.icon;
                            return (
                              <span key={pIdx} className="ria-pillar-badge">
                                <PilIcon size={13} color="#C8962E" />
                                <span>{pil.label}</span>
                              </span>
                            );
                          })}
                        </div>

                        {/* Pull-Quote Highlight Strip */}
                        <blockquote className="ria-pull-quote">
                          “{activePrinciple.quote}”
                        </blockquote>
                      </div>

                      {/* Right: Gold-Framed Candid Campus Photo */}
                      <div className="ria-spot-photo-col">
                        <div className="ria-spot-photo-frame">
                          <img
                            src={activePrinciple.image}
                            alt={activePrinciple.title}
                            loading="lazy"
                            className="ria-spot-photo-img"
                          />
                        </div>
                        <p className="ria-spot-photo-caption">
                          {activePrinciple.caption}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Navigation Bar */}
                    <div className="ria-principle-spot-footer">
                      <button
                        type="button"
                        onClick={() =>
                          setActivePrincipleIndex(
                            (prev) => (prev - 1 + enrichedPrinciples.length) % enrichedPrinciples.length
                          )
                        }
                        className="ria-principle-nav-btn"
                      >
                        <ChevronLeft size={15} />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivePrincipleIndex(nextPrincipleIndex)}
                        className="ria-principle-nav-btn is-next"
                      >
                        <span>Next Principle: {nextPrinciple.title}</span>
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          5. INSTITUTIONAL LEADERSHIP — HANGING 3D FLIP ACADEMY ID BADGES
          ========================================================================== */}
      <section className="ria-leaders-section">
        <div className="container">
          {/* Editorial Section Header */}
          <div className="ria-leaders-header">
            <span className="ria-leaders-pill">
              <Sparkles size={13} color="#D4AF37" />
              <span>ACADEMY LEADERSHIP</span>
              <Sparkles size={13} color="#D4AF37" />
            </span>

            <h2 className="ria-leaders-title">
              <span>Institutional </span>
              <span className="ria-leaders-title-gold">Leadership</span>
            </h2>

            <p className="ria-leaders-subtitle">
              Guided by visionary educationists committed to student wellbeing, academic distinction, and ethical character.
            </p>
          </div>

          {/* Two Hanging Lanyard Assemblies */}
          <div className="ria-lanyards-grid">
            {[
              {
                id: 'RIA-001',
                person: leadership.founder,
                rolePill: 'FOUNDER & CHAIRMAN',
                frontSubtitle: 'Visionary Educationist & Philanthropist',
                backHeader: "FOUNDER'S ADDRESS",
                backRoleLine: 'Founder & Chairman',
                backHeading: 'Building an Academy of Heart & Mind',
                backSignature: 'Mrs. Varalakshmi B.S. · Founder'
              },
              {
                id: 'RIA-002',
                person: leadership.principal,
                rolePill: 'PRINCIPAL',
                frontSubtitle: 'M.B.A., B.Ed. · Academic Head',
                backHeader: "PRINCIPAL'S DESK",
                backRoleLine: 'Principal · M.B.A., B.Ed.',
                backHeading: "Empowering Every Child's Unique Potential",
                backSignature: 'Mr. Manjunatha R.A. · Principal'
              }
            ].map((card, idx) => {
              const isFlipped = !!flippedLeaderCards[idx];

              return (
                <div key={card.id} className="ria-lanyard-assembly">
                  {/* Brushed Metallic Gold Board Pin */}
                  <div className="ria-wall-pin" aria-hidden="true">
                    <span className="ria-wall-pin-inner" />
                  </div>

                  {/* Woven Deep Forest Green Ribbon Lanyard Strap */}
                  <div className="ria-lanyard-strap" aria-hidden="true">
                    <span className="ria-lanyard-weave" />
                    <span className="ria-lanyard-text">RIA</span>
                  </div>

                  {/* Hanging Pendulum + Clasp + 3D Flip Badge (Persistent key for smooth flip) */}
                  <motion.div
                    animate={{
                      rotate: isFlipped ? [0, 3.2, -1.2, 0] : [0, -3.2, 1.2, 0]
                    }}
                    transition={{ duration: 0.75, ease: 'easeInOut' }}
                    className="ria-pendulum-pivot"
                  >
                    {/* Brushed-Gold Lobster Clasp & D-Ring */}
                    <div className="ria-clasp-hardware" aria-hidden="true">
                      <span className="ria-clasp-ring" />
                      <span className="ria-clasp-hook" />
                    </div>

                    {/* 3D Perspective Card Holder */}
                    <div
                      role="button"
                      tabIndex={0}
                      aria-pressed={isFlipped}
                      aria-label={`${card.person.name}, ${card.rolePill}. Click to ${
                        isFlipped ? 'view ID profile' : 'read message'
                      }.`}
                      onClick={() => toggleLeaderCard(idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleLeaderCard(idx);
                        }
                      }}
                      className="ria-id-perspective"
                    >
                      <div className={`ria-id-flipper ${isFlipped ? 'is-flipped' : ''}`}>
                        {/* ================= FRONT FACE ================= */}
                        <div className="ria-id-face ria-id-front">
                          {/* Slot Punch & Top Gold Accent Strip */}
                          <div className="ria-id-top-strip" />
                          <div className="ria-id-slot-punch" aria-hidden="true" />

                          {/* Crest & School Header */}
                          <div className="ria-id-school-head">
                            <img
                              src="/images/school/ria-crest.svg"
                              alt=""
                              aria-hidden="true"
                              className="ria-id-mini-crest"
                            />
                            <span>RAINBOW INNOVATIVE ACADEMY</span>
                          </div>

                          {/* Centered Rounded Portrait + Translucent Seal */}
                          <div className="ria-id-portrait-wrap">
                            <img
                              src={card.person.image}
                              alt={card.person.name}
                              loading="lazy"
                              className="ria-id-portrait"
                            />
                            <img
                              src="/images/school/ria-crest.svg"
                              alt=""
                              aria-hidden="true"
                              className="ria-id-seal-watermark"
                            />
                          </div>

                          {/* Minimal Identity Details */}
                          <div className="ria-id-identity">
                            <h3 className="ria-id-name">{card.person.name}</h3>
                            <span className="ria-id-role-pill">{card.rolePill}</span>
                            <p className="ria-id-sub">{card.frontSubtitle}</p>
                          </div>

                          {/* Decorative Barcode & ID Code */}
                          <div className="ria-id-barcode-block">
                            <svg
                              className="ria-id-barcode-svg"
                              viewBox="0 0 180 22"
                              aria-hidden="true"
                            >
                              {[
                                2, 6, 9, 14, 17, 22, 27, 30, 35, 38, 44, 48, 52, 57, 61, 66, 70, 74,
                                80, 84, 88, 93, 98, 102, 108, 112, 116, 121, 126, 130, 136, 140,
                                145, 150, 154, 160, 165, 170, 175
                              ].map((xPos, bIdx) => (
                                <rect
                                  key={bIdx}
                                  x={xPos}
                                  y="0"
                                  width={bIdx % 3 === 0 ? '2.6' : '1.4'}
                                  height="22"
                                  fill="#0D3B1E"
                                  opacity="0.72"
                                />
                              ))}
                            </svg>
                            <div className="ria-id-code-text">
                              RIA LEADERSHIP · ID: {card.id}
                            </div>
                          </div>

                          {/* Interactive Prompt Footer */}
                          <div className="ria-id-flip-footer">
                            <RotateCw size={13} color="#C8962E" />
                            <span>Click to Flip &amp; Read Message</span>
                          </div>
                        </div>

                        {/* ================= BACK FACE ================= */}
                        <div className="ria-id-face ria-id-back">
                          <div className="ria-id-back-band">{card.backHeader}</div>

                          <div className="ria-id-back-minihead">
                            <img
                              src={card.person.image}
                              alt=""
                              aria-hidden="true"
                              className="ria-id-back-thumb"
                            />
                            <div>
                              <div className="ria-id-back-name">{card.person.name}</div>
                              <div className="ria-id-back-role">{card.backRoleLine}</div>
                            </div>
                          </div>

                          <h4 className="ria-id-back-title">{card.backHeading}</h4>

                          <blockquote className="ria-id-back-quote">
                            "{card.person.message}"
                          </blockquote>

                          <div className="ria-id-back-bottom">
                            <div className="ria-id-back-sign">{card.backSignature}</div>
                            <div className="ria-id-flip-footer">
                              <RotateCw size={13} color="#C8962E" />
                              <span>Back to ID Profile</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          6. VERIFIED AWARDS & RECOGNITION (Deep Forest Green & Warm Gold 3x2 Grid)
          ========================================================================== */}
      <section
        className="section-padding"
        style={{
          backgroundColor: '#FAF9F6',
          backgroundImage:
            'linear-gradient(to right, rgba(13, 59, 30, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 59, 30, 0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          position: 'relative'
        }}
      >
        <div className="container">
          <SectionHeader
            badge="ACHIEVEMENTS"
            badgeVariant="yellow"
            title="Institutional Accolades"
            subtitle="Genuine honors recognizing our pedagogical commitments and community contributions."
          />

          <MobileCardCarousel
            className="grid-3col about-awards-grid"
            label="Institutional Accolades"
          >
            {[
              {
                tag: 'ACADEMIC EXCELLENCE',
                title: 'Best School in Academic Excellence 2024',
                description: 'Recognized for outstanding scholastic standards and learning outcomes.',
                badgeYear: '2024',
                icon: Award
              },
              {
                tag: 'CERTIFICATION',
                title: 'ISO 9001:2015 Certified Institution',
                description: 'Setting international benchmarks in educational quality management.',
                icon: ShieldCheck
              },
              {
                tag: 'TECHNOLOGY & INNOVATION',
                title: 'Digital School & Smart Learning Award',
                description: 'Honored for pioneering digital classroom integration and smart learning.',
                icon: Trophy
              },
              {
                tag: 'HOLISTIC DEVELOPMENT',
                title: 'Outstanding Co-Curricular Programs',
                description: 'Acclaimed for comprehensive arts, sports, and leadership initiatives.',
                icon: Star
              },
              {
                tag: 'ENVIRONMENTAL LEADERSHIP',
                title: 'Green School Eco-Initiative',
                description: 'Awarded for campus sustainability, conservation, and eco-awareness.',
                icon: Leaf
              },
              {
                tag: 'SOCIAL IMPACT',
                title: 'Community Outreach & Service Honor',
                description: 'Lauded for civic engagement, community partnerships, and service.',
                icon: Heart
              }
            ].map((accolade, i) => {
              const IconComp = accolade.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="accolade-card"
                  style={{
                    backgroundColor: '#0D3B1E',
                    backgroundImage:
                      'radial-gradient(circle at 92% 12%, rgba(212, 175, 55, 0.18) 0%, transparent 48%), radial-gradient(circle at 8% 92%, rgba(242, 202, 82, 0.1) 0%, transparent 45%)',
                    borderRadius: '16px',
                    padding: '1.85rem',
                    border: '1px solid rgba(212, 175, 55, 0.62)',
                    boxShadow: '0 14px 32px rgba(13, 59, 30, 0.18), 0 4px 14px rgba(212, 175, 55, 0.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {/* Subtle Organic Geometric Pattern Overlay */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: '-24px',
                      bottom: '-24px',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      border: '1px solid rgba(242, 202, 82, 0.12)',
                      boxShadow: 'inset 0 0 0 14px rgba(212, 175, 55, 0.05)',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Card Header: Tag Pill Left + Gold Medal/Badge Icon Right */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '1.25rem',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        color: '#FFFFFF',
                        backgroundColor: 'rgba(212, 175, 55, 0.28)',
                        border: '1px solid rgba(242, 202, 82, 0.38)',
                        padding: '0.28rem 0.7rem',
                        borderRadius: '9999px'
                      }}
                    >
                      {accolade.tag}
                    </span>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: accolade.badgeYear ? '0.35rem 0.65rem' : '0.45rem',
                        borderRadius: '9999px',
                        backgroundColor: 'rgba(242, 202, 82, 0.14)',
                        border: '1px solid rgba(242, 202, 82, 0.45)',
                        color: '#F2CA52',
                        flexShrink: 0
                      }}
                    >
                      <IconComp size={20} color="#F2CA52" />
                      {accolade.badgeYear && (
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            color: '#F7DB7A',
                            letterSpacing: '0.03em'
                          }}
                        >
                          {accolade.badgeYear}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h4
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      lineHeight: 1.32,
                      marginBottom: '0.65rem',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    {accolade.title}
                  </h4>

                  {/* Concise Pale Gold / Cream Description */}
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: '#E6DEC8',
                      lineHeight: 1.6,
                      margin: 0,
                      marginTop: 'auto',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    {accolade.description}
                  </p>
                </motion.div>
              );
            })}
          </MobileCardCarousel>
        </div>
      </section>

      {/* ==========================================================================
          7. ADMISSION ENQUIRY CTA (Warm Cream Section with Wide Deep Green Feature Card)
          ========================================================================== */}
      <section className="section-padding section-cream" style={{ position: 'relative' }}>
        <div className="container">
          <div
            className="card-plum editorial-split-reverse"
            style={{
              padding: 'clamp(1.35rem, 4vw, 3.5rem)',
              borderTop: '4px solid var(--yellow-sunshine)',
              alignItems: 'center'
            }}
          >
            <div>
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--cream-warm)', marginBottom: '0.85rem' }}>
                Experience the Rainbow Innovative Academy Culture
              </h2>
              <p style={{ color: 'var(--text-light-muted)', fontSize: '1.08rem', lineHeight: 1.7, margin: 0 }}>
                We welcome families to schedule a personalized campus tour and observe our vibrant classrooms in action.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'stretch' }}>
              <Link to="/apply" className="btn-coral" style={{ padding: '1rem 2rem', justifyContent: 'center' }}>
                <GraduationCap size={20} />
                <span>Apply Online for 2026–27</span>
              </Link>
              <Link to="/gallery" className="btn-outline-white" style={{ padding: '0.95rem 2rem', justifyContent: 'center' }}>
                <span>View Campus Gallery</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        /* Concept 4 Enriched: Ornate Editorial Compass & Card Split */
        .ria-compass-section {
          background-color: #FAF9F6;
          padding: clamp(2.25rem, 4vw, 3.25rem) clamp(0.75rem, 2.5vw, 2rem);
          position: relative;
          overflow: hidden;
        }
        .ria-compass-outer-frame {
          position: relative;
          max-width: 1440px;
          margin: 0 auto;
          padding: clamp(1.75rem, 3vw, 2.5rem) clamp(0.5rem, 2vw, 1.5rem);
          border: 1px solid rgba(212, 175, 55, 0.42);
          border-radius: 26px;
          box-shadow: inset 0 0 0 6px rgba(212, 175, 55, 0.06);
          overflow: hidden;
        }
        .ria-botanical-watermark {
          position: absolute;
          width: 210px;
          height: 210px;
          opacity: 0.07;
          pointer-events: none;
        }
        .ria-botanical-watermark.is-tr {
          top: -8px;
          right: -8px;
        }
        .ria-botanical-watermark.is-bl {
          bottom: -8px;
          left: -8px;
        }
        .ria-compass-inner {
          position: relative;
          z-index: 2;
        }
        .ria-compass-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 1.75rem;
        }
        .ria-compass-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.95rem;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.9rem;
        }
        .ria-compass-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.9rem, 3.8vw, 2.95rem);
          font-weight: 700;
          color: #0D3B1E;
          letter-spacing: -0.02em;
          line-height: 1.18;
          margin: 0;
        }
        .ria-compass-title-gold {
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .ria-compass-subtitle {
          font-size: clamp(0.95rem, 1.25vw, 1.06rem);
          color: rgba(13, 59, 30, 0.75);
          line-height: 1.65;
          max-width: 672px;
          margin: 0.75rem auto 1.25rem;
        }
        .ria-header-divider {
          width: 160px;
          height: 2px;
          margin: 0 auto;
          background: linear-gradient(90deg, transparent, #D4AF37, transparent);
        }

        .ria-compass-grid {
          display: grid;
          grid-template-columns: minmax(0, 5.4fr) minmax(0, 6.6fr);
          gap: clamp(2rem, 3.5vw, 3rem);
          align-items: center;
        }
        .ria-compass-wrap {
          display: flex;
          justify-content: center;
          padding: 2.5rem 3.5rem;
        }
        .ria-compass-dial {
          position: relative;
          width: 310px;
          height: 310px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 18px 45px rgba(13, 59, 30, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ria-astrolabe-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .ria-compass-needle {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ria-compass-needle-tip {
          position: absolute;
          top: 40px;
          left: 50%;
          transform: translateX(-50%);
          width: 2.5px;
          height: 70px;
          background: linear-gradient(to top, rgba(212, 175, 55, 0.15), #D4AF37);
          border-radius: 9999px;
        }
        .ria-compass-hub {
          position: relative;
          z-index: 2;
          width: 92px;
          height: 92px;
          border-radius: 50%;
          background: #0D3B1E;
          border: 2px solid #D4AF37;
          padding: 4px;
          box-shadow: 0 12px 28px rgba(13, 59, 30, 0.24);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ria-compass-hub-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1px solid rgba(243, 198, 105, 0.45);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.1rem;
        }
        .ria-compass-crest {
          width: 40px;
          height: 40px;
          object-fit: contain;
        }
        .ria-compass-hub-label {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #F3C669;
          line-height: 1;
        }
        .ria-compass-hub-estd {
          font-size: 0.52rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(255, 255, 255, 0.75);
        }
        .ria-compass-node {
          position: absolute;
          transform: translate(-50%, -50%);
          z-index: 3;
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1.5px solid rgba(13, 59, 30, 0.18);
          color: #0D3B1E;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.05rem;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(13, 59, 30, 0.08);
          transition: all 0.28s ease;
        }
        .ria-compass-node:hover {
          border-color: #D4AF37;
          transform: translate(-50%, -50%) scale(1.06);
        }
        .ria-compass-node.is-active {
          background: #0D3B1E;
          border: 2px solid #D4AF37;
          color: #F3C669;
          transform: translate(-50%, -50%) scale(1.1);
          box-shadow: 0 10px 26px rgba(13, 59, 30, 0.25), 0 0 0 5px rgba(212, 175, 55, 0.2);
        }
        .ria-compass-node-num {
          font-family: var(--font-heading);
          font-size: 0.62rem;
          font-weight: 800;
        }
        .ria-compass-ext-label {
          position: absolute;
          font-family: var(--font-heading);
          font-size: 0.66rem;
          font-weight: 700;
          color: #0D3B1E;
          white-space: nowrap;
          pointer-events: none;
          background: rgba(250, 249, 246, 0.96);
          padding: 0.2rem 0.55rem;
          border-radius: 9999px;
          border: 1px solid rgba(13, 59, 30, 0.12);
          line-height: 1.2;
        }
        .ria-compass-node.is-active .ria-compass-ext-label {
          color: #0D3B1E;
          border-color: rgba(212, 175, 55, 0.6);
          background: #FFFFFF;
          box-shadow: 0 4px 12px rgba(212, 175, 55, 0.2);
        }
        .ria-compass-ext-label.pos-top {
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
        }
        .ria-compass-ext-label.pos-tr {
          left: calc(100% + 8px);
          top: 50%;
          transform: translateY(-50%);
          max-width: 108px;
          white-space: normal;
          text-align: center;
          border-radius: 10px;
        }
        .ria-compass-ext-label.pos-br {
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-35%);
        }
        .ria-compass-ext-label.pos-bl {
          top: calc(100% + 8px);
          right: 50%;
          transform: translateX(35%);
        }
        .ria-compass-ext-label.pos-tl {
          right: calc(100% + 8px);
          top: 50%;
          transform: translateY(-50%);
          max-width: 112px;
          white-space: normal;
          text-align: center;
          border-radius: 10px;
        }

        /* Right Column */
        .ria-compass-right {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .ria-principle-spotlight {
          position: relative;
          background: #FFFFFF;
          border-radius: 24px;
          padding: clamp(1.25rem, 2.4vw, 1.65rem);
          border: 1px solid rgba(212, 175, 55, 0.5);
          box-shadow: 0 20px 45px rgba(13, 59, 30, 0.1);
        }
        .ria-spot-inner-frame {
          position: absolute;
          inset: 10px;
          border: 1px solid rgba(212, 175, 55, 0.28);
          border-radius: 16px;
          pointer-events: none;
        }
        .ria-principle-spot-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1.15rem;
          position: relative;
          z-index: 1;
        }
        .ria-spot-badges {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .ria-principle-badge {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: #FFFFFF;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          padding: 0.32rem 0.85rem;
          border-radius: 9999px;
        }
        .ria-principle-tag-pill {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 600;
          color: #0D3B1E;
          background: #FAF9F6;
          border: 1px solid rgba(212, 175, 55, 0.4);
          padding: 0.28rem 0.75rem;
          border-radius: 9999px;
        }
        .ria-principle-num-ghost {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 2.15rem;
          font-weight: 700;
          color: rgba(212, 175, 55, 0.35);
          line-height: 1;
        }

        .ria-spot-split {
          display: grid;
          grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
          gap: 1.5rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .ria-principle-spot-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.45rem, 2.3vw, 1.95rem);
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.24;
          margin: 0 0 0.75rem;
        }
        .ria-title-quote {
          color: #C8962E;
        }
        .ria-principle-spot-desc {
          font-size: 0.94rem;
          color: rgba(13, 59, 30, 0.8);
          line-height: 1.7;
          margin: 0;
        }
        .ria-pillar-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: 1rem;
        }
        .ria-pillar-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: #FAF9F6;
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: #0D3B1E;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 0.32rem 0.75rem;
          border-radius: 9999px;
        }
        .ria-pull-quote {
          margin: 1rem 0 0;
          padding: 0.65rem 0.9rem;
          background: #FAF9F6;
          border-left: 4px solid #D4AF37;
          border-radius: 0 10px 10px 0;
          font-style: italic;
          font-size: 0.88rem;
          color: rgba(13, 59, 30, 0.9);
          line-height: 1.5;
        }

        .ria-spot-photo-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .ria-spot-photo-frame {
          border-radius: 16px;
          border: 2px solid rgba(212, 175, 55, 0.6);
          padding: 4px;
          background: #FAF9F6;
          box-shadow: 0 8px 20px rgba(13, 59, 30, 0.1);
          aspect-ratio: 4 / 3;
          max-height: 210px;
          overflow: hidden;
        }
        .ria-spot-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 11px;
          display: block;
        }
        .ria-spot-photo-caption {
          font-size: 0.74rem;
          color: rgba(13, 59, 30, 0.72);
          text-align: center;
          line-height: 1.45;
          margin: 0.55rem 0 0;
        }

        .ria-principle-spot-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-top: 1.4rem;
          padding-top: 1.15rem;
          border-top: 1px solid rgba(13, 59, 30, 0.1);
          position: relative;
          z-index: 1;
        }
        .ria-principle-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.55rem 1.1rem;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 1px solid rgba(212, 175, 55, 0.6);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .ria-principle-nav-btn:hover {
          background: #FAF9F6;
        }
        .ria-principle-nav-btn.is-next {
          background: #0D3B1E;
          border-color: #D4AF37;
          color: #F3C669;
          font-weight: 700;
        }
        .ria-principle-nav-btn.is-next:hover {
          background: #14532D;
        }

        /* Hanging 3D Flip Academy Leadership ID Badges */
        .ria-leaders-section {
          background-color: #FAF9F6;
          padding: clamp(2.5rem, 4.5vw, 3.75rem) 0;
        }
        .ria-leaders-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 1.75rem;
        }
        .ria-leaders-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.95rem;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.9rem;
        }
        .ria-leaders-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.9rem, 3.8vw, 2.95rem);
          font-weight: 700;
          color: #0D3B1E;
          letter-spacing: -0.02em;
          line-height: 1.18;
          margin: 0;
        }
        .ria-leaders-title-gold {
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .ria-leaders-subtitle {
          font-size: clamp(0.95rem, 1.25vw, 1.06rem);
          color: rgba(13, 59, 30, 0.75);
          line-height: 1.65;
          max-width: 672px;
          margin: 0.75rem auto 0;
        }

        .ria-lanyards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.25rem 3rem;
          max-width: 920px;
          margin: 1.75rem auto 0;
          justify-items: center;
        }
        .ria-lanyard-assembly {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 315px;
        }
        .ria-wall-pin {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: linear-gradient(135deg, #F5C76B 0%, #B8860B 100%);
          box-shadow: 0 3px 8px rgba(13, 59, 30, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 4;
        }
        .ria-wall-pin-inner {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #FFFDF5;
        }
        .ria-lanyard-strap {
          position: relative;
          width: 34px;
          height: 44px;
          margin-top: -4px;
          background: linear-gradient(90deg, #092B15 0%, #0D3B1E 50%, #092B15 100%);
          border-left: 1px solid rgba(212, 175, 55, 0.45);
          border-right: 1px solid rgba(212, 175, 55, 0.45);
          box-shadow: 0 6px 14px rgba(13, 59, 30, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ria-lanyard-weave {
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            45deg,
            rgba(212, 175, 55, 0.12) 0px,
            rgba(212, 175, 55, 0.12) 2px,
            transparent 2px,
            transparent 7px
          );
        }
        .ria-lanyard-text {
          position: relative;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: #F3C669;
          writing-mode: vertical-rl;
          text-orientation: upright;
        }
        .ria-pendulum-pivot {
          transform-origin: top center;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ria-pendulum-pivot:hover {
          transform: rotate(1.2deg);
        }
        .ria-clasp-hardware {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: -2px;
          margin-bottom: -10px;
          z-index: 5;
          pointer-events: none;
        }
        .ria-clasp-ring {
          width: 16px;
          height: 10px;
          border-radius: 9999px;
          border: 2.5px solid #C8962E;
          background: #FAF9F6;
        }
        .ria-clasp-hook {
          width: 12px;
          height: 16px;
          border-radius: 4px 4px 8px 8px;
          background: linear-gradient(135deg, #F3C669 0%, #B8860B 100%);
          border: 1px solid rgba(13, 59, 30, 0.2);
          box-shadow: 0 3px 6px rgba(13, 59, 30, 0.2);
          margin-top: -2px;
        }

        .ria-id-perspective {
          width: min(100%, 315px);
          height: 440px;
          perspective: 1200px;
          cursor: pointer;
          outline: none;
        }
        .ria-id-flipper {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          will-change: transform;
          transition: transform 0.78s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ria-id-flipper.is-flipped {
          transform: rotateY(180deg);
        }
        .ria-id-face {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 22px 48px rgba(13, 59, 30, 0.16);
        }

        /* Front Face */
        .ria-id-front {
          background: #FFFFFF;
          border: 2px solid rgba(212, 175, 55, 0.55);
          padding: 1.5rem;
          align-items: center;
          text-align: center;
        }
        .ria-id-top-strip {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 8px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
        }
        .ria-id-slot-punch {
          width: 46px;
          height: 8px;
          border-radius: 9999px;
          background: #FAF9F6;
          border: 1.5px solid rgba(13, 59, 30, 0.18);
          margin-top: 2px;
        }
        .ria-id-school-head {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-heading);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #0D3B1E;
        }
        .ria-id-mini-crest {
          width: 22px;
          height: 22px;
          object-fit: contain;
        }
        .ria-id-portrait-wrap {
          position: relative;
          width: 112px;
          height: 112px;
        }
        .ria-id-portrait {
          width: 100%;
          height: 100%;
          border-radius: 16px;
          object-fit: cover;
          object-position: top center;
          border: 2px solid #D4AF37;
          box-shadow: 0 8px 20px rgba(13, 59, 30, 0.15);
          display: block;
        }
        .ria-id-seal-watermark {
          position: absolute;
          right: -10px;
          bottom: -8px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          padding: 3px;
          border: 1px solid rgba(212, 175, 55, 0.6);
          box-shadow: 0 3px 8px rgba(13, 59, 30, 0.14);
        }
        .ria-id-identity {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.45rem;
        }
        .ria-id-name {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.32rem;
          font-weight: 700;
          color: #0D3B1E;
          margin: 0;
          line-height: 1.2;
        }
        .ria-id-role-pill {
          display: inline-block;
          background: linear-gradient(90deg, #B8860B 0%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 0.26rem 0.85rem;
          border-radius: 9999px;
        }
        .ria-id-sub {
          font-size: 0.76rem;
          color: rgba(13, 59, 30, 0.75);
          margin: 0;
        }
        .ria-id-barcode-block {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.28rem;
        }
        .ria-id-barcode-svg {
          width: 170px;
          height: 20px;
        }
        .ria-id-code-text {
          font-family: var(--font-heading);
          font-size: 0.64rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: rgba(13, 59, 30, 0.62);
        }
        .ria-id-flip-footer {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          width: 100%;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(13, 59, 30, 0.1);
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(13, 59, 30, 0.8);
        }

        /* Back Face */
        .ria-id-back {
          background: #FAF9F6;
          border: 2px solid #D4AF37;
          transform: rotateY(180deg);
          padding: 0 1.25rem 0.95rem;
          text-align: left;
        }
        .ria-id-back-band {
          background: linear-gradient(90deg, #B8860B 0%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-align: center;
          padding: 0.45rem 1rem;
          margin: 0 -1.25rem;
        }
        .ria-id-back-minihead {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-top: 0.65rem;
        }
        .ria-id-back-thumb {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          border: 1.5px solid #D4AF37;
          object-fit: cover;
          object-position: top center;
          flex-shrink: 0;
        }
        .ria-id-back-name {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.2;
        }
        .ria-id-back-role {
          font-size: 0.7rem;
          font-weight: 600;
          color: #C8962E;
        }
        .ria-id-back-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.25;
          margin: 0.45rem 0 0;
        }
        .ria-id-back-quote {
          font-size: 0.75rem;
          color: rgba(13, 59, 30, 0.86);
          line-height: 1.48;
          font-style: italic;
          border-left: 2.5px solid #D4AF37;
          padding-left: 0.7rem;
          margin: 0.45rem 0 0;
        }
        .ria-id-back-bottom {
          margin-top: auto;
          padding-top: 0.45rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .ria-id-back .ria-id-flip-footer {
          padding-top: 0.5rem;
        }
        .ria-id-back-sign {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          color: #0D3B1E;
        }

        @media (max-width: 1100px) {
          .ria-compass-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 767px) {
          .about-hero-section {
            padding: 3rem 0 2.5rem !important;
          }
          .about-hero-section p {
            font-size: 0.96rem !important;
            line-height: 1.6 !important;
          }
          .ria-lanyards-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 2.5rem;
          }
          .ria-id-perspective {
            height: 475px;
          }
          .ria-id-front {
            padding: 1.25rem;
          }
          .ria-id-back {
            padding: 0 1.15rem 1.15rem;
          }
          .ria-id-back-band {
            margin: 0 -1.15rem;
          }
          .ria-id-back-quote {
            font-size: 0.76rem;
            line-height: 1.48;
          }
          .ria-compass-section {
            padding: 1.4rem 0.65rem;
          }
          .ria-compass-outer-frame {
            border-radius: 18px;
            padding: 1.2rem 0.65rem;
          }
          .ria-compass-header {
            margin-bottom: 0.75rem;
          }
          .ria-compass-subtitle {
            font-size: 0.84rem;
            line-height: 1.5;
            margin-top: 0.4rem;
          }
          .ria-compass-grid {
            gap: 0.85rem;
          }
          .ria-compass-wrap {
            padding: 0.35rem 0;
          }
          .ria-compass-dial {
            width: 220px;
            height: 220px;
          }
          .ria-compass-needle-tip {
            top: 26px;
            height: 46px;
          }
          .ria-compass-hub {
            width: 66px;
            height: 66px;
          }
          .ria-compass-hub-label {
            font-size: 0.62rem;
          }
          .ria-compass-hub-estd {
            font-size: 0.44rem;
          }
          .ria-compass-crest {
            width: 24px;
            height: 24px;
          }
          .ria-compass-node {
            width: 38px;
            height: 38px;
          }
          .ria-compass-node-num {
            font-size: 0.54rem;
          }
          .ria-compass-ext-label {
            display: none;
          }
          .ria-principle-spotlight {
            padding: 1rem;
            border-radius: 18px;
          }
          .ria-spot-inner-frame {
            inset: 6px;
            border-radius: 12px;
          }
          .ria-principle-spot-top {
            margin-bottom: 0.6rem;
          }
          .ria-principle-num-ghost {
            font-size: 1.5rem;
          }
          .ria-spot-split {
            grid-template-columns: minmax(0, 1fr);
            gap: 0.75rem;
          }
          .ria-principle-spot-title {
            font-size: 1.22rem;
            margin-bottom: 0.4rem;
          }
          .ria-principle-spot-desc {
            font-size: 0.84rem;
            line-height: 1.55;
          }
          .ria-pillar-badges {
            margin-top: 0.6rem;
            gap: 0.35rem;
          }
          .ria-pillar-badge {
            font-size: 0.68rem;
            padding: 0.22rem 0.55rem;
          }
          .ria-pull-quote {
            margin-top: 0.6rem;
            padding: 0.45rem 0.7rem;
            font-size: 0.8rem;
          }
          .ria-spot-photo-frame {
            max-height: 150px;
          }
          .ria-spot-photo-caption {
            font-size: 0.7rem;
            margin-top: 0.35rem;
          }
          .ria-principle-spot-footer {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-top: 0.85rem;
            padding-top: 0.75rem;
          }
          .ria-principle-spot-footer button {
            flex: 1;
            padding: 0.45rem 0.7rem;
            font-size: 0.75rem;
            justify-content: center;
          }
          .about-vision-card {
            border-radius: 18px !important;
            padding: 1.25rem !important;
          }
          .about-milestones-grid {
            display: flex !important;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 0.65rem !important;
            scrollbar-width: none;
            padding-bottom: 0.25rem;
          }
          .about-milestones-grid::-webkit-scrollbar {
            display: none;
          }
          .about-milestones-grid button {
            flex: 0 0 210px;
            width: 210px;
            min-height: 108px;
            justify-content: center;
            padding: 0.85rem !important;
            border-radius: 16px !important;
            scroll-snap-align: center;
          }
          .accolade-card {
            min-height: 205px;
            padding: 1.3rem !important;
            border-radius: 16px !important;
          }
        }
        @media (max-width: 390px) {
          .ria-id-perspective {
            height: 495px;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;
