import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Phone,
  ArrowRight,
  ClipboardList,
  UserCheck,
  Award,
  Clock,
  MapPin,
  HelpCircle,
  FileText,
  Headphones
} from 'lucide-react';
import { schoolInfo, admissionSteps, admissionDocuments, faqs } from '../data/schoolData';
import SectionHeader from '../components/SectionHeader';

export const Admissions = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedGrade, setSelectedGrade] = useState('Nursery');
  const [checkedDocs, setCheckedDocs] = useState({});
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const ageGuidelines = [
    { grade: 'Pre-Nursery', age: '2.5 – 3 Years', cutoff: 'As of June 1, 2026', focus: 'Sensory discovery, verbal expression, social play' },
    { grade: 'Nursery', age: '3 – 4 Years', cutoff: 'As of June 1, 2026', focus: 'Foundational motor skills, phonetic rhymes, art exploration' },
    { grade: 'LKG', age: '4 – 5 Years', cutoff: 'As of June 1, 2026', focus: 'Early literacy, number readiness, interactive smartboard activities' },
    { grade: 'UKG', age: '5 – 6 Years', cutoff: 'As of June 1, 2026', focus: 'Sentence building, basic arithmetic, curiosity-driven science' },
    { grade: 'Class 1', age: '6+ Years', cutoff: 'As of June 1, 2026', focus: 'CBSE primary core subjects, coding foundations, reading clubs' },
    { grade: 'Classes 2 to 10', age: 'Age Appropriate', cutoff: 'Based on verified Transfer Certificate', focus: 'Systematic CBSE curriculum, laboratory practicals, sports, leadership' }
  ];

  const toggleDoc = (index) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const selectedAgeInfo = ageGuidelines.find((g) => g.grade === selectedGrade) || ageGuidelines[1];
  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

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
        <div className="ambient-glow-coral" style={{ top: '-160px', right: '-120px' }} />
        <div className="ambient-glow-yellow" style={{ bottom: '-150px', left: '-150px' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginBottom: '1.25rem', display: 'inline-block' }}
          >
            <span className="badge-dark-yellow">
              <GraduationCap size={15} color="var(--yellow-sunshine)" />
              <span>Admissions Open for Session 2026–2027 · Bengaluru</span>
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
            Where Curious Minds Begin Their Journey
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
              margin: '0 auto 2.5rem'
            }}
          >
            A warm, supportive, and transparent admission process from Nursery through Class 10. We invite your family to join our thriving academic community.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}
          >
            <Link to="/apply" className="btn-coral" style={{ padding: '1rem 2.4rem', fontSize: '1.05rem' }}>
              <GraduationCap size={20} />
              <span>Apply Online for 2026–27</span>
            </Link>

            <a
              href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
              className="btn-outline-white"
              style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}
            >
              <Phone size={18} />
              <span>Call Admissions: {schoolInfo.contact.phones[0]}</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================================
          2. INTERACTIVE ADMISSION JOURNEY (Extended 4-Column Horizontal Cards)
          ========================================================================== */}
      <section className="section-padding section-cream">
        <div className="container">
          <SectionHeader
            badge="FOUR TRANSPARENT STEPS"
            badgeVariant="coral"
            title="The 4-Step Admission Journey"
            subtitle="Straightforward and transparent from your first campus visit to your child's first day in class."
          />

          {/* Stepper Progress Bar & Stage Cards - Full Width 4 Columns */}
          <div
            className="grid-4col admissions-steps-grid"
            style={{
              marginBottom: '2rem',
              alignItems: 'stretch'
            }}
          >
            {admissionSteps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                    borderRadius: '20px',
                    backgroundColor: isActive ? 'var(--plum-deep)' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : 'var(--text-dark)',
                    border: '2px solid',
                    borderColor: isActive ? 'var(--coral-vibrant)' : 'var(--border-light)',
                    boxShadow: isActive ? '0 12px 28px rgba(10, 54, 18, 0.2)' : 'var(--shadow-xs)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '0.9rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 800,
                        fontSize: '1.8rem',
                        color: isActive ? 'var(--coral-vibrant)' : 'var(--text-muted)'
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.65rem',
                        borderRadius: '50px',
                        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'var(--cream-warm)',
                        color: isActive ? 'var(--yellow-sunshine)' : 'var(--text-muted)'
                      }}
                    >
                      Stage {idx + 1}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 0.5rem 0', lineHeight: 1.3 }}>
                    {step.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.86rem',
                      color: isActive ? 'rgba(255, 255, 255, 0.8)' : 'var(--text-body)',
                      lineHeight: 1.5,
                      margin: 0
                    }}
                  >
                    {step.description}
                  </p>

                  {isActive && (
                    <motion.div
                      layoutId="stepActiveIndicator"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        backgroundColor: 'var(--coral-vibrant)'
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Detailed Stage Spotlight Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStepIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="admissions-spotlight-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                padding: 'clamp(1.35rem, 3.5vw, 2.75rem)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 'clamp(1.25rem, 3vw, 2rem)'
              }}
            >
              <div style={{ flex: 1, minWidth: 'min(100%, 260px)' }}>
                <span className="badge-coral" style={{ marginBottom: '0.85rem' }}>
                  Stage 0{activeStepIndex + 1} Deep Dive
                </span>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '0.85rem' }}>
                  {admissionSteps[activeStepIndex].title}
                </h3>
                <p style={{ color: 'var(--text-body)', fontSize: '1.02rem', lineHeight: 1.7, margin: '0 0 1.5rem 0' }}>
                  {admissionSteps[activeStepIndex].description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <Clock size={16} color="var(--coral-vibrant)" />
                  <span>Prompt resolution: Academic counselors respond within 24 business hours.</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/apply" className="btn-coral" style={{ padding: '0.85rem 1.8rem' }}>
                  <span>Begin Online Application</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ==========================================================================
          3. INTERACTIVE AGE ELIGIBILITY & DOCUMENT CHECKLIST (Balanced 2-Col Full Width)
          ========================================================================== */}
      <section className="section-padding section-sage">
        <div className="container">
          <div
            className="editorial-split"
            style={{
              alignItems: 'start'
            }}
          >
            {/* Left: Age Eligibility Explorer */}
            <div
              className="admissions-panel-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                padding: 'clamp(1.25rem, 3.5vw, 2.5rem)'
              }}
            >
              <span className="badge-yellow" style={{ marginBottom: '1rem' }}>
                Age Calculator & Benchmarks
              </span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '1.25rem' }}>
                Age Eligibility Matrix (2026–27)
              </h3>

              {/* Grade Selector Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {ageGuidelines.map((row) => (
                  <button
                    key={row.grade}
                    onClick={() => setSelectedGrade(row.grade)}
                    style={{
                      padding: '0.48rem 1rem',
                      borderRadius: '50px',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      backgroundColor: selectedGrade === row.grade ? 'var(--plum-deep)' : 'var(--cream-warm)',
                      color: selectedGrade === row.grade ? '#FFFFFF' : 'var(--text-dark)',
                      border: '1px solid',
                      borderColor: selectedGrade === row.grade ? 'var(--plum-deep)' : 'var(--border-light)',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {row.grade}
                  </button>
                ))}
              </div>

              {/* Selected Grade Highlight Card */}
              <motion.div
                key={selectedAgeInfo.grade}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  backgroundColor: 'var(--cream-warm)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: '1px solid var(--border-light)',
                  borderLeft: '5px solid var(--coral-vibrant)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>
                    {selectedAgeInfo.grade}
                  </h4>
                  <span
                    style={{
                      backgroundColor: 'var(--coral-vibrant)',
                      color: '#FFFFFF',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.75rem',
                      borderRadius: '50px'
                    }}
                  >
                    {selectedAgeInfo.age}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                  <strong>Cutoff Benchmark:</strong> {selectedAgeInfo.cutoff}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  <strong>Curriculum Emphasis:</strong> {selectedAgeInfo.focus}
                </div>
              </motion.div>
            </div>

            {/* Right: Interactive Document Checklist Tracker */}
            <div
              className="admissions-panel-card"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                padding: 'clamp(1.25rem, 3.5vw, 2.5rem)'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span className="badge-coral">
                    Verification Checklist
                  </span>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--coral-vibrant)' }}>
                    {checkedCount} of {admissionDocuments.length} Ready
                  </span>
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '1.25rem' }}>
                  Required Verification Documents
                </h3>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                    gap: '0.85rem'
                  }}
                >
                {admissionDocuments.map((doc, idx) => {
                  const isChecked = !!checkedDocs[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleDoc(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                        padding: '0.85rem 1.15rem',
                        borderRadius: '12px',
                        backgroundColor: isChecked ? 'rgba(27, 107, 46, 0.08)' : 'var(--cream-warm)',
                        border: '1px solid',
                        borderColor: isChecked ? 'rgba(27, 107, 46, 0.4)' : 'var(--border-light)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '6px',
                          border: '2px solid',
                          borderColor: isChecked ? '#1B6B2E' : 'var(--border-medium)',
                          backgroundColor: isChecked ? '#1B6B2E' : '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {isChecked && <CheckCircle2 size={16} color="#FFFFFF" />}
                      </div>
                      <span
                        style={{
                          fontSize: '0.92rem',
                          color: isChecked ? '#0A3612' : 'var(--text-dark)',
                          fontWeight: isChecked ? 600 : 500,
                          textDecoration: isChecked ? 'line-through' : 'none'
                        }}
                      >
                        {doc}
                      </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          4. EXPANDABLE FREQUENTLY ASKED QUESTIONS (Asymmetric 5/7 Split Layout)
          ========================================================================== */}
      <section className="section-padding" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="container">
          <div className="faq-split-grid">
            {/* Left Column: Sticky Header + Elevated Deep Forest Green Counseling Card */}
            <div className="faq-left-sticky">
              <SectionHeader
                badge="QUESTIONS & ANSWERS"
                badgeVariant="yellow"
                centered={false}
                title="Frequently Asked Questions"
                subtitle="Clear details on curriculum, transport routes, timings, and campus security."
              />

              <div className="faq-counseling-card">
                <div className="faq-counseling-texture" aria-hidden="true" />

                <div className="faq-counseling-head">
                  <span className="faq-counseling-icon">
                    <Headphones size={20} />
                  </span>
                  <h3 className="faq-counseling-title">Direct Admissions Counseling</h3>
                </div>

                <div className="faq-counseling-details">
                  <div className="faq-counseling-row">
                    <MapPin size={17} className="faq-detail-icon" />
                    <span>{schoolInfo.contact.address}</span>
                  </div>

                  <div className="faq-counseling-row">
                    <Clock size={17} className="faq-detail-icon" />
                    <span className="faq-detail-highlight">
                      {schoolInfo.contact.phones[0]} · {schoolInfo.contact.officeHours}
                    </span>
                  </div>
                </div>

                <div className="faq-counseling-actions">
                  <Link to="/apply" className="faq-submit-btn">
                    <span>Submit Enquiry</span>
                    <ArrowRight size={16} />
                  </Link>

                  <a
                    href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                    className="faq-call-link"
                  >
                    <Phone size={15} />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Numbered Interactive FAQ Accordion Cards */}
            <div className="faq-accordion-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                const numLabel = `0${index + 1}`;
                return (
                  <div
                    key={index}
                    className={`faq-accordion-card ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="faq-accordion-trigger"
                      aria-expanded={isOpen}
                    >
                      <span className="faq-trigger-left">
                        <span className="faq-index-badge">{numLabel}</span>
                        <span className="faq-question-text">{faq.q}</span>
                      </span>

                      <span className="faq-chevron-badge" aria-hidden="true">
                        <ChevronDown size={17} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="faq-answer-body">{faq.a}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================================
          5. STRONG APPLY NOW CALL TO ACTION (Wide Dark Feature on Subtle Green Tint)
          ========================================================================== */}
      <section className="section-padding section-sage" style={{ position: 'relative' }}>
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
              <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.85rem)', fontWeight: 800, color: 'var(--cream-warm)', marginBottom: '0.85rem' }}>
                Ready to Begin Your Child's Journey?
              </h2>
              <p style={{ color: 'var(--text-light-muted)', fontSize: '1.08rem', lineHeight: 1.7, margin: 0 }}>
                Submit an online enquiry or visit our admissions office in Konadasapura to tour our campus and interact with our academic faculty.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'stretch' }}>
              <Link to="/apply" className="btn-coral" style={{ padding: '1rem 2rem', fontSize: '1.02rem', justifyContent: 'center' }}>
                <GraduationCap size={20} />
                <span>Apply Online for 2026–27</span>
              </Link>

              <a
                href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
                className="btn-outline-white"
                style={{ padding: '0.95rem 2rem', fontSize: '1.02rem', justifyContent: 'center' }}
              >
                <Phone size={18} />
                <span>{schoolInfo.contact.phones[0]}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        /* FAQ Asymmetric 5/7 Split & Redesigned Components */
        .faq-split-grid {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
          gap: clamp(1.75rem, 3.5vw, 3.25rem);
          align-items: start;
        }
        @media (min-width: 1025px) {
          .faq-left-sticky {
            position: sticky;
            top: 6.75rem;
          }
        }
        .faq-counseling-card {
          position: relative;
          background: linear-gradient(145deg, #0D3B1E 0%, #124A27 100%);
          color: #FAF9F6;
          border-radius: 20px;
          padding: 1.65rem;
          border: 1.5px solid #C6831B;
          box-shadow: 0 16px 36px rgba(13, 59, 30, 0.2);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .faq-counseling-texture {
          position: absolute;
          right: -30px;
          bottom: -30px;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 1px solid rgba(242, 202, 82, 0.14);
          box-shadow: inset 0 0 0 16px rgba(198, 131, 27, 0.06);
          pointer-events: none;
        }
        .faq-counseling-head {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          position: relative;
          z-index: 1;
        }
        .faq-counseling-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #C6831B;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 16px rgba(198, 131, 27, 0.35);
        }
        .faq-counseling-title {
          font-size: 1.12rem;
          font-weight: 800;
          color: #FFFFFF;
          margin: 0;
        }
        .faq-counseling-details {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          position: relative;
          z-index: 1;
        }
        .faq-counseling-row {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.9rem;
          color: #E6EFE8;
          line-height: 1.55;
        }
        .faq-detail-icon {
          color: #C6831B;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .faq-detail-highlight {
          color: #F7DB7A;
          font-weight: 600;
        }
        .faq-counseling-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 0.25rem;
          position: relative;
          z-index: 1;
        }
        .faq-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.8rem 1.55rem;
          border-radius: 9999px;
          background: #C6831B;
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 20px rgba(198, 131, 27, 0.35);
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .faq-submit-btn svg {
          transition: transform 0.22s ease;
        }
        .faq-submit-btn:hover {
          background: #B07214;
          transform: translateY(-1px);
        }
        .faq-submit-btn:hover svg {
          transform: translateX(4px);
        }
        .faq-call-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.75rem 1.15rem;
          border-radius: 9999px;
          border: 1px solid rgba(250, 249, 246, 0.3);
          color: #FAF9F6;
          font-family: var(--font-heading);
          font-size: 0.86rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }
        .faq-call-link:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: #F7DB7A;
        }

        /* Numbered FAQ Accordion Cards */
        .faq-accordion-list {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }
        .faq-accordion-card {
          background: #FFFFFF;
          border-radius: 16px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 4px 14px rgba(13, 59, 30, 0.04);
          overflow: hidden;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }
        .faq-accordion-card:hover {
          border-color: rgba(198, 131, 27, 0.5);
          box-shadow: 0 10px 24px rgba(13, 59, 30, 0.08);
        }
        .faq-accordion-card.is-open {
          border: 1.5px solid #C6831B;
          border-left: 4px solid #C6831B;
          box-shadow: 0 12px 28px rgba(13, 59, 30, 0.09);
        }
        .faq-accordion-trigger {
          width: 100%;
          padding: 1.2rem 1.35rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          background: transparent;
          border: none;
          text-align: left;
          cursor: pointer;
          transition: background-color 0.22s ease;
        }
        .faq-accordion-card.is-open .faq-accordion-trigger {
          background: rgba(198, 131, 27, 0.06);
        }
        .faq-trigger-left {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          min-width: 0;
        }
        .faq-index-badge {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: rgba(13, 59, 30, 0.08);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.78rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background-color 0.22s ease, color 0.22s ease;
        }
        .faq-accordion-card.is-open .faq-index-badge {
          background: #C6831B;
          color: #FFFFFF;
        }
        .faq-question-text {
          font-family: var(--font-heading);
          font-size: clamp(0.95rem, 1.5vw, 1.05rem);
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.38;
        }
        .faq-chevron-badge {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(13, 59, 30, 0.06);
          color: #0D3B1E;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.25s ease, background-color 0.22s ease, color 0.22s ease;
        }
        .faq-accordion-card.is-open .faq-chevron-badge {
          background: #C6831B;
          color: #FFFFFF;
          transform: rotate(180deg);
        }
        .faq-answer-body {
          padding: 0 1.35rem 1.25rem 4rem;
          color: var(--text-body);
          font-size: 0.94rem;
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .faq-split-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 767px) {
          .faq-counseling-card {
            padding: 1.25rem;
            border-radius: 16px;
          }
          .faq-counseling-actions a {
            flex: 1;
            justify-content: center;
          }
          .faq-accordion-trigger {
            padding: 1rem;
          }
          .faq-trigger-left {
            gap: 0.7rem;
          }
          .faq-answer-body {
            padding: 0 1rem 1.05rem 1rem;
            font-size: 0.9rem;
          }
          .admissions-steps-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 0.65rem !important;
            margin-bottom: 1.25rem !important;
          }
          .admissions-steps-grid button {
            padding: 0.9rem 0.85rem !important;
            border-radius: 14px !important;
          }
          .admissions-steps-grid h3 {
            font-size: 0.96rem !important;
          }
          .admissions-steps-grid p {
            font-size: 0.78rem !important;
            line-height: 1.4 !important;
          }
          .admissions-spotlight-card,
          .admissions-panel-card {
            border-radius: 18px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Admissions;
