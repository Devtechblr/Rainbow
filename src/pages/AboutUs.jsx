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
  const milestonesTrackRef = useRef(null);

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
    { name: 'Burnished-Gold', hex: '#C47D14', glow: 'rgba(196, 125, 20, 0.35)' },
    { name: 'Amber-Gold', hex: '#D99B26', glow: 'rgba(217, 155, 38, 0.35)' },
    { name: 'Emerald-Forest', hex: '#1B6B2E', glow: 'rgba(27, 107, 46, 0.35)' },
    { name: 'Leaf-Green', hex: '#2A8C40', glow: 'rgba(42, 140, 64, 0.35)' },
    { name: 'Antique-Gold', hex: '#B47212', glow: 'rgba(180, 114, 18, 0.35)' }
  ];

  const principleIcons = [Lightbulb, ShieldCheck, Heart, BookOpen, Compass];

  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* ==========================================================================
          1. CINEMATIC HERO (Deep Plum #21162E)
          ========================================================================== */}
      <section
        className="section-plum"
        style={{
          padding: '7rem 0 3.5rem',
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
            style={{
              fontSize: 'clamp(1.85rem, 4.8vw, 3.8rem)',
              color: 'var(--cream-warm)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              marginBottom: '1.25rem'
            }}
          >
            Nurturing Inquiring Minds & Compassionate Leaders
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(196, 125, 20, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--coral-vibrant)'
                    }}
                  >
                    <Eye size={26} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--coral-vibrant)',
                      backgroundColor: 'rgba(196, 125, 20, 0.1)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '50px'
                    }}
                  >
                    North Star
                  </span>
                </div>

                <h3 style={{ fontSize: '1.55rem', color: 'var(--text-dark)', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.015em' }}>
                  Our Vision
                </h3>

                <p
                  style={{
                    color: 'var(--text-body)',
                    fontSize: '1.05rem',
                    lineHeight: 1.75,
                    fontStyle: 'italic',
                    position: 'relative',
                    paddingLeft: '1.25rem',
                    borderLeft: '3px solid var(--coral-vibrant)'
                  }}
                >
                  "{visionMission.vision}"
                </p>
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-muted)',
                  fontSize: '0.86rem'
                }}
              >
                <CheckCircle2 size={16} color="var(--coral-vibrant)" />
                <span>Empowering Global Learners · Lifelong Innovators</span>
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(242, 202, 82, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--plum-deep)'
                    }}
                  >
                    <Target size={26} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--plum-deep)',
                      backgroundColor: 'rgba(242, 202, 82, 0.25)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: '50px'
                    }}
                  >
                    Daily Action
                  </span>
                </div>

                <h3 style={{ fontSize: '1.55rem', color: 'var(--text-dark)', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.015em' }}>
                  Our Mission
                </h3>

                <p
                  style={{
                    color: 'var(--text-body)',
                    fontSize: '1.05rem',
                    lineHeight: 1.75,
                    fontStyle: 'italic',
                    position: 'relative',
                    paddingLeft: '1.25rem',
                    borderLeft: '3px solid var(--lavender-soft)'
                  }}
                >
                  "{visionMission.mission}"
                </p>
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--text-muted)',
                  fontSize: '0.86rem'
                }}
              >
                <CheckCircle2 size={16} color="var(--lavender-soft)" />
                <span>Values-Driven Curriculum · Joyful Exploration</span>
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
                background: 'linear-gradient(90deg, #C47D14 0%, #F2CA52 35%, #2A8C40 70%, #0A3612 100%)',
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
            <div ref={milestonesTrackRef} className="grid-5col about-milestones-grid">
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
          4. FIVE PRINCIPLES GUIDING RIA (Wide Balanced Two-Column Stage, Deep Green)
          ========================================================================== */}
      <section className="section-padding section-plum" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="ambient-glow-coral" style={{ top: '-120px', left: '-100px' }} />
        <div className="ambient-glow-yellow" style={{ bottom: '-120px', right: '-100px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <SectionHeader
            badge="OUR CORE TENETS"
            badgeVariant="yellow"
            light={true}
            title="The 5 Principles Guiding RIA"
            subtitle="The enduring educational philosophy instilled across all academic, sporting, and leadership programs."
          />

          <div
            className="editorial-split"
            style={{
              alignItems: 'stretch',
              marginTop: '1.5rem'
            }}
          >
            {/* Left: Interactive Principle Selector Track */}
            <div className="about-principles-track" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {visionMission.coreValues.map((v, i) => {
                const isActive = activePrincipleIndex === i;
                const IconComp = principleIcons[i] || Lightbulb;
                return (
                  <motion.button
                    key={i}
                    onClick={() => setActivePrincipleIndex(i)}
                    whileHover={{ x: 6 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.15rem 1.4rem',
                      borderRadius: '16px',
                      backgroundColor: isActive ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                      border: '1.5px solid',
                      borderColor: isActive ? 'var(--yellow-sunshine)' : 'rgba(242, 202, 82, 0.18)',
                      boxShadow: isActive ? '0 8px 24px rgba(0, 0, 0, 0.3)' : 'none',
                      color: '#FFFFFF',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          backgroundColor: isActive ? 'var(--coral-vibrant)' : 'rgba(242, 202, 82, 0.16)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 800,
                          fontSize: '0.92rem',
                          flexShrink: 0
                        }}
                      >
                        0{i + 1}
                      </div>

                      <div>
                        <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#FFFFFF' }}>
                          {v.title}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: isActive ? 'var(--yellow-sunshine)' : 'var(--text-light-muted)' }}>
                          Principle 0{i + 1} of 05
                        </div>
                      </div>
                    </div>

                    <ChevronRight
                      size={20}
                      color={isActive ? 'var(--yellow-sunshine)' : 'rgba(255, 255, 255, 0.4)'}
                      style={{
                        transform: isActive ? 'translateX(4px)' : 'none',
                        transition: 'transform 0.2s'
                      }}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Expansive Animated Feature Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePrincipleIndex}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '28px',
                  border: '1px solid rgba(242, 202, 82, 0.28)',
                  padding: 'clamp(1.35rem, 4vw, 3.25rem)',
                  boxShadow: 'var(--shadow-plum)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <span
                    style={{
                      backgroundColor: 'rgba(242, 202, 82, 0.18)',
                      color: 'var(--yellow-sunshine)',
                      border: '1px solid rgba(242, 202, 82, 0.4)',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '50px',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em'
                    }}
                  >
                    Principle 0{activePrincipleIndex + 1} Spotlight
                  </span>

                  <span
                    style={{
                      color: 'var(--yellow-sunshine)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      opacity: 0.4
                    }}
                  >
                    0{activePrincipleIndex + 1}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.7rem, 2.6vw, 2.3rem)',
                    fontWeight: 800,
                    color: 'var(--cream-warm)',
                    lineHeight: 1.2,
                    marginBottom: '1.25rem',
                    letterSpacing: '-0.02em'
                  }}
                >
                  {visionMission.coreValues[activePrincipleIndex].title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-light-muted)',
                    fontSize: '1.1rem',
                    lineHeight: 1.8,
                    marginBottom: '2rem'
                  }}
                >
                  {visionMission.coreValues[activePrincipleIndex].description}
                </p>

                {/* Practical Educational Application */}
                <div
                  style={{
                    backgroundColor: 'rgba(6, 34, 11, 0.65)',
                    padding: '1.25rem 1.5rem',
                    borderRadius: '16px',
                    border: '1px solid rgba(242, 202, 82, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem'
                  }}
                >
                  <Sparkles size={22} color="var(--yellow-sunshine)" style={{ flexShrink: 0 }} />
                  <div style={{ fontSize: '0.92rem', color: '#FFFFFF', lineHeight: 1.5 }}>
                    <strong>Everyday Integration:</strong> Woven into our daily CBSE classroom deliberations, morning assemblies, and student-led club projects.
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          5. INSTITUTIONAL LEADERSHIP (Wide Alternating Editorial Feature Frames)
          ========================================================================== */}
      <section className="section-padding section-cream">
        <div className="container">
          <SectionHeader
            badge="GOVERNANCE & MENTORSHIP"
            badgeVariant="coral"
            title="Institutional Leadership"
            subtitle="Guided by visionary educationists committed to student wellbeing, academic distinction, and ethical character."
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Founder & Chairman Profile (Prominent Large Portrait Left, Editorial Copy Right) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="editorial-split about-leadership-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '28px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-lg)',
                padding: 'clamp(1.5rem, 3.5vw, 3rem)'
              }}
            >
              {/* Large Portrait Showcase */}
              <div style={{ textAlign: 'center' }}>
                <div
                  className="about-portrait-box"
                  style={{
                    width: '100%',
                    maxWidth: '340px',
                    height: 'clamp(320px, 48vw, 420px)',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    margin: '0 auto',
                    border: '4px solid #FFFFFF',
                    boxShadow: '0 20px 45px rgba(10, 54, 18, 0.16)',
                    position: 'relative'
                  }}
                >
                  <img
                    src={leadership.founder.image}
                    alt={leadership.founder.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(10, 54, 18, 0.95), transparent)',
                      padding: '1.5rem 1rem 1rem',
                      color: '#FFFFFF'
                    }}
                  >
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      {leadership.founder.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--yellow-sunshine)' }}>
                      {leadership.founder.role}
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Editorial Narrative */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  <span className="badge-coral">
                    Founder's Address
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {leadership.founder.qualifications}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)',
                    fontWeight: 800,
                    color: 'var(--text-dark)',
                    lineHeight: 1.25,
                    marginBottom: '1.25rem',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Building an Academy of Heart & Mind
                </h3>

                <blockquote
                  style={{
                    fontSize: '1.05rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.8,
                    fontStyle: 'italic',
                    borderLeft: '4px solid var(--coral-vibrant)',
                    paddingLeft: 'clamp(0.9rem, 2.5vw, 1.5rem)',
                    margin: '0 0 1.75rem 0'
                  }}
                >
                  "{leadership.founder.message}"
                </blockquote>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
                    gap: '1rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="var(--coral-vibrant)" />
                    <span>Holistic Pedagogy</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="var(--coral-vibrant)" />
                    <span>Ethical Stewardship</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Principal Profile (Alternating: Editorial Copy Left, Prominent Portrait Right) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="editorial-split-reverse about-leadership-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '28px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-lg)',
                padding: 'clamp(1.5rem, 3.5vw, 3rem)'
              }}
            >
              {/* Principal Editorial Narrative */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  <span className="badge-lavender">
                    Principal's Desk
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                    {leadership.principal.qualifications}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)',
                    fontWeight: 800,
                    color: 'var(--text-dark)',
                    lineHeight: 1.25,
                    marginBottom: '1.25rem',
                    letterSpacing: '-0.02em'
                  }}
                >
                  Empowering Every Child's Unique Potential
                </h3>

                <blockquote
                  style={{
                    fontSize: '1.05rem',
                    color: 'var(--text-body)',
                    lineHeight: 1.8,
                    fontStyle: 'italic',
                    borderLeft: '4px solid var(--lavender-soft)',
                    paddingLeft: 'clamp(0.9rem, 2.5vw, 1.5rem)',
                    margin: '0 0 1.75rem 0'
                  }}
                >
                  "{leadership.principal.message}"
                </blockquote>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
                    gap: '1rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="var(--lavender-soft)" />
                    <span>Individual Attention</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 600 }}>
                    <CheckCircle2 size={16} color="var(--lavender-soft)" />
                    <span>Scientific Inquiry</span>
                  </div>
                </div>
              </div>

              {/* Large Portrait Showcase */}
              <div style={{ textAlign: 'center' }}>
                <div
                  className="about-portrait-box"
                  style={{
                    width: '100%',
                    maxWidth: '340px',
                    height: 'clamp(320px, 48vw, 420px)',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    margin: '0 auto',
                    border: '4px solid #FFFFFF',
                    boxShadow: '0 20px 45px rgba(10, 54, 18, 0.16)',
                    position: 'relative'
                  }}
                >
                  <img
                    src={leadership.principal.image}
                    alt={leadership.principal.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(10, 54, 18, 0.95), transparent)',
                      padding: '1.5rem 1rem 1rem',
                      color: '#FFFFFF'
                    }}
                  >
                    <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                      {leadership.principal.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--yellow-sunshine)' }}>
                      {leadership.principal.role}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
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
                      'radial-gradient(circle at 92% 12%, rgba(198, 131, 27, 0.18) 0%, transparent 48%), radial-gradient(circle at 8% 92%, rgba(242, 202, 82, 0.1) 0%, transparent 45%)',
                    borderRadius: '16px',
                    padding: '1.85rem',
                    border: '1px solid rgba(198, 131, 27, 0.62)',
                    boxShadow: '0 14px 32px rgba(13, 59, 30, 0.18), 0 4px 14px rgba(198, 131, 27, 0.16)',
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
                      boxShadow: 'inset 0 0 0 14px rgba(198, 131, 27, 0.05)',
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
                        backgroundColor: 'rgba(198, 131, 27, 0.28)',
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
        @media (max-width: 767px) {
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
          .about-milestones-grid::-webkit-scrollbar,
          .about-principles-track::-webkit-scrollbar {
            display: none;
          }
          .about-milestones-grid button {
            flex: 0 0 215px;
            width: 215px;
            min-height: 112px;
            justify-content: center;
            padding: 0.9rem 0.85rem !important;
            border-radius: 16px !important;
            scroll-snap-align: center;
          }
          .about-principles-track {
            flex-direction: row !important;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 0.65rem !important;
            scrollbar-width: none;
            padding-bottom: 0.25rem;
          }
          .about-principles-track button {
            flex: 0 0 auto;
            min-width: 215px;
            max-width: 245px;
            padding: 0.85rem 1rem !important;
            border-radius: 14px !important;
            scroll-snap-align: start;
          }
          .about-leadership-card {
            border-radius: 18px !important;
            padding: 1.15rem !important;
          }
          .about-portrait-box {
            max-width: 280px !important;
            height: 270px !important;
            border-radius: 16px !important;
          }
          .accolade-card {
            min-height: 210px;
            padding: 1.35rem !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;
