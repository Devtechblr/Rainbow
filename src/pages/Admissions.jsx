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
  Headphones,
  ShieldCheck,
  Check
} from 'lucide-react';
import { schoolInfo, admissionSteps, admissionDocuments, faqs } from '../data/schoolData';
import SectionHeader from '../components/SectionHeader';
import MobileCardCarousel from '../components/MobileCardCarousel';

const journeyStages = [
  {
    num: '01',
    stageLabel: 'Stage 1',
    title: 'Enquiry & Campus Tour',
    tag: 'Campus Walkthrough',
    description:
      'Submit an online enquiry or visit our Konadasapura admissions desk to tour the campus and collect the prospectus.'
  },
  {
    num: '02',
    stageLabel: 'Stage 2',
    title: 'Interaction & Assessment',
    tag: 'Child-Friendly',
    description:
      'An informal child-friendly interaction for Pre-Primary & Grade 1, and a basic readiness check for Grade 2 and above.'
  },
  {
    num: '03',
    stageLabel: 'Stage 3',
    title: 'Document Verification',
    tag: 'Simple Checklist',
    description:
      'Submit the Birth Certificate, student & parent Aadhaar copies, previous report cards, and Transfer Certificate.'
  },
  {
    num: '04',
    stageLabel: 'Stage 4',
    title: 'Offer & Fee Confirmation',
    tag: 'Seat Confirmed',
    description:
      'Complete admission formalities and fee confirmation upon seat allocation to secure enrollment for 2026–2027.'
  }
];

export const Admissions = () => {
  const [activeStage, setActiveStage] = useState('01');
  const [selectedGrade, setSelectedGrade] = useState('Nursery');
  const [checkedDocs, setCheckedDocs] = useState({});
  const [activeFaqStage, setActiveFaqStage] = useState('academics');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqStages = [
    {
      id: 'academics',
      stepLabel: 'STEP 01',
      tabLabel: 'Step 01: Academics & Faculty',
      mobileLabel: '01 · Academics',
      icon: GraduationCap,
      spotlightTitle: 'Academic Spotlight',
      spotlightCopy:
        'CBSE curriculum from Nursery to Class 10 with 1:25 personalized teacher-student ratio, experiential STEM labs, and holistic co-curricular programs.',
      tags: ['CBSE Affiliated', 'Experiential Learning', 'Smart Classrooms'],
      ctaLabel: 'Book a Campus Visit',
      questions: [
        {
          q: faqs[0].q,
          a: 'Rainbow Innovative Academy follows the Central Board of Secondary Education (CBSE), New Delhi curriculum (Affiliation No: 831372), integrating experiential learning, smart classrooms, and hands-on foundational discovery from Nursery to Class 10.',
          checks: ['CBSE Affiliation: 831372', 'Smart Classrooms', 'Experiential Labs']
        },
        {
          q: faqs[1].q,
          a: faqs[1].a,
          checks: ['Nursery: 2.5–3 Years', 'LKG: 3.5–4 Years', 'UKG: 4.5–5 Years']
        },
        {
          q: faqs[4].q,
          a: faqs[4].a,
          checks: ['1:25 Optimal Ratio', 'Individual Mentoring', 'Academic Support']
        }
      ]
    },
    {
      id: 'safety',
      stepLabel: 'STEP 02',
      tabLabel: 'Step 02: Safety & Transport',
      mobileLabel: '02 · Safety & Bus',
      icon: ShieldCheck,
      spotlightTitle: 'Safety & Transit Spotlight',
      spotlightCopy:
        '24/7 CCTV surveillance across the 4,000+ sq. meter campus, dedicated first-aid medical room, and GPS-enabled school buses with female attendants.',
      tags: ['24/7 CCTV', 'GPS Bus Fleet', 'Medical Room'],
      ctaLabel: 'Book a Campus Visit',
      questions: [
        {
          q: faqs[2].q,
          a: faqs[2].a,
          checks: ['24/7 CCTV Coverage', 'Trained Security Guards', 'Dedicated Medical Room']
        },
        {
          q: faqs[3].q,
          a: faqs[3].a,
          checks: ['GPS Live Tracking', 'Female Attendants', 'East Bengaluru Routes']
        }
      ]
    },
    {
      id: 'admissions',
      stepLabel: 'STEP 03',
      tabLabel: 'Step 03: Admissions & Enrollment',
      mobileLabel: '03 · Admissions',
      icon: UserCheck,
      spotlightTitle: 'Admissions Spotlight',
      spotlightCopy:
        'Transparent 4-step enrollment for Session 2026–2027 with direct parent-teacher communication and structured quarterly progress reviews.',
      tags: ['Session 2026–27', 'Direct Counseling', 'Regular PTMs'],
      ctaLabel: 'Apply Online Now',
      questions: [
        {
          q: faqs[5].q,
          a: faqs[5].a,
          checks: ['Regular PTMs', 'Quarterly Reports', 'Direct Teacher Updates']
        },
        {
          q: 'How can parents contact the admissions office?',
          a: `Visit us at ${schoolInfo.contact.address}, call ${schoolInfo.contact.phones[0]}, or email ${schoolInfo.contact.email} (${schoolInfo.contact.officeHours}).`,
          checks: [schoolInfo.contact.phones[0], 'Mon–Sat: 8:30 AM – 4:30 PM']
        }
      ]
    }
  ];

  const currentFaqStage = faqStages.find((s) => s.id === activeFaqStage) || faqStages[0];
  const StageSpotlightIcon = currentFaqStage.icon;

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
            className="editorial-hero-title"
          >
            <span className="editorial-hero-lead">Where Curious Minds</span>
            <span className="editorial-hero-accent">Begin Their Journey</span>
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
          2. THE 4-STEP ADMISSION JOURNEY — CONCEPT 3: EXPANDING HORIZONTAL FAN
          ========================================================================== */}
      <section className="section-padding" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="container">
          {/* Editorial Section Header */}
          <div className="adm-fan-header">
            <span className="adm-fan-pill">
              <Sparkles size={13} color="#D4AF37" />
              <span>FOUR TRANSPARENT STEPS</span>
              <Sparkles size={13} color="#D4AF37" />
            </span>

            <h2 className="adm-fan-title">
              <span>The 4-Step </span>
              <span className="adm-fan-title-gold">Admission Journey</span>
            </h2>

            <p className="adm-fan-subtitle">
              Straightforward and transparent from your first campus visit to your child&apos;s first day in class.
            </p>
          </div>

          {/* Desktop Interactive 4-Panel Horizontal Fan (>= 1024px) */}
          <div className="adm-fan-desktop">
            {journeyStages.map((stage) => {
              const isActive = activeStage === stage.num;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveStage(stage.num)}
                  onMouseEnter={() => setActiveStage(stage.num)}
                  aria-expanded={isActive}
                  className={`adm-fan-panel ${isActive ? 'is-active' : 'is-collapsed'}`}
                >
                  <div className="adm-fan-panel-top">
                    <span className="adm-fan-num">{stage.num}</span>
                    <span className="adm-fan-stage-badge">{stage.stageLabel}</span>
                  </div>

                  <div className="adm-fan-panel-mid">
                    <h3 className="adm-fan-panel-title">{stage.title}</h3>
                    <p className="adm-fan-panel-desc">{stage.description}</p>
                  </div>

                  <span className="adm-fan-panel-tag">{stage.tag}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile & Tablet Horizontal Touch-Swipeable Carousel (< 1024px) */}
          <div className="adm-fan-mobile">
            <MobileCardCarousel className="adm-fan-mobile-grid" label="4-Step Admission Journey">
              {journeyStages.map((stage) => (
                <div key={stage.num} className="adm-fan-mobile-card">
                  <div className="adm-fan-active-top">
                    <span className="adm-fan-num-active">{stage.num}</span>
                    <span className="adm-fan-stage-badge">{stage.stageLabel}</span>
                  </div>
                  <h3 className="adm-fan-active-title">{stage.title}</h3>
                  <p className="adm-fan-active-desc">{stage.description}</p>
                  <span className="adm-fan-active-tag">{stage.tag}</span>
                </div>
              ))}
            </MobileCardCarousel>
          </div>

          {/* Elevated Bottom Counselor Bar */}
          <div className="adm-counselor-bar">
            <div className="adm-counselor-left">
              <Clock size={18} color="#C8962E" style={{ flexShrink: 0 }} />
              <span>
                Academic counselors respond within <strong>24 business hours.</strong>
              </span>
            </div>

            <Link to="/apply" className="adm-counselor-cta">
              <span>Begin Online Application</span>
              <ArrowRight size={16} />
            </Link>
          </div>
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
          4. FREQUENTLY ASKED QUESTIONS — CONCEPT 2: PARENT JOURNEY STEP-TABS
          ========================================================================== */}
      <section className="section-padding faq-journey-section">
        <div className="container">
          {/* 1. Section Header */}
          <div className="faq-journey-header">
            <span className="faq-hub-pill">
              <Sparkles size={13} color="#D4AF37" />
              <span>PARENT KNOWLEDGE HUB</span>
              <Sparkles size={13} color="#D4AF37" />
            </span>
            <h2 className="faq-journey-title">Frequently Asked Questions</h2>
            <p className="faq-journey-subtitle">
              Step-by-step guidance on academics, campus safety, transport, and admissions.
            </p>
          </div>

          {/* 2. 3-Stage Navigation Tabs */}
          <div className="faq-stage-tabs" role="tablist" aria-label="FAQ Journey Stages">
            {faqStages.map((stage) => {
              const isActive = activeFaqStage === stage.id;
              const TabIcon = stage.icon;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFaqStage(stage.id);
                    setOpenFaqIndex(0);
                  }}
                  className={`faq-stage-tab ${isActive ? 'is-active' : ''}`}
                >
                  <TabIcon
                    size={17}
                    className="faq-stage-tab-icon"
                    color={isActive ? '#D4AF37' : '#0D3B1E'}
                  />
                  <span className="faq-tab-desktop-label">{stage.tabLabel}</span>
                  <span className="faq-tab-mobile-label">{stage.mobileLabel}</span>
                  {isActive && <span className="faq-tab-active-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {/* 3. Interactive Split Showcase Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFaqStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="faq-showcase-grid"
            >
              {/* Left Column: Featured Stage Spotlight Card */}
              <div className="faq-spotlight-card">
                <span className="faq-corner-bracket is-tl" aria-hidden="true" />
                <span className="faq-corner-bracket is-br" aria-hidden="true" />

                <div className="faq-spotlight-badge">
                  <StageSpotlightIcon size={15} color="#D4AF37" />
                  <span>{currentFaqStage.stepLabel}</span>
                </div>

                <h3 className="faq-spotlight-title">{currentFaqStage.spotlightTitle}</h3>
                <p className="faq-spotlight-copy">{currentFaqStage.spotlightCopy}</p>

                <div className="faq-spotlight-tags">
                  {currentFaqStage.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="faq-spotlight-tag">
                      • {tag}
                    </span>
                  ))}
                </div>

                <Link to="/apply" className="faq-spotlight-cta">
                  <span>{currentFaqStage.ctaLabel}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* Right Column: Stage-Specific Expandable Accordion Cards */}
              <div className="faq-cards-col">
                <div className="faq-cards-stack">
                  {currentFaqStage.questions.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className={`faq-q-card ${isOpen ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="faq-q-trigger"
                          aria-expanded={isOpen}
                        >
                          <span className="faq-q-left">
                            <span className="faq-q-dot" aria-hidden="true" />
                            <span className="faq-q-text">{item.q}</span>
                          </span>

                          <span className="faq-q-chevron" aria-hidden="true">
                            <ChevronDown size={18} />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div className="faq-q-body">
                                <p className="faq-q-answer">{item.a}</p>
                                {item.checks && (
                                  <div className="faq-q-checks">
                                    {item.checks.map((chk, cIdx) => (
                                      <span key={cIdx} className="faq-q-check-pill">
                                        <Check size={13} color="#D4AF37" />
                                        <span>{chk}</span>
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                <div className="faq-counselor-link-row">
                  <Link to="/apply" className="faq-counselor-link">
                    <span>Have more questions? Ask an Admissions Counselor</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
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
        /* Concept 3: Expanding Horizontal Fan (4-Step Admission Journey) */
        .adm-fan-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 2.5rem;
        }
        .adm-fan-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          background: #FAF9F6;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.9rem;
        }
        .adm-fan-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.9rem, 3.8vw, 2.95rem);
          font-weight: 700;
          color: #0D3B1E;
          letter-spacing: -0.02em;
          line-height: 1.18;
          margin: 0;
        }
        .adm-fan-title-gold {
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .adm-fan-subtitle {
          font-size: clamp(0.95rem, 1.25vw, 1.05rem);
          color: rgba(13, 59, 30, 0.75);
          line-height: 1.65;
          max-width: 672px;
          margin: 0.75rem auto 0;
        }

        .adm-fan-desktop {
          display: flex;
          gap: 1rem;
          max-width: 1152px;
          margin: 0 auto;
          height: 330px;
          align-items: stretch;
        }
        .adm-fan-panel {
          border-radius: 18px;
          padding: 1.65rem;
          text-align: left;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: flex 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
          overflow: hidden;
          min-width: 0;
          height: 100%;
        }
        .adm-fan-panel.is-active {
          flex: 2.3 1 0;
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.18), transparent 65%), #0D3B1E;
          border: 2px solid #D4AF37;
          box-shadow: 0 20px 44px rgba(13, 59, 30, 0.22);
        }
        .adm-fan-panel.is-collapsed {
          flex: 1 1 0;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 4px 14px rgba(13, 59, 30, 0.04);
        }
        .adm-fan-panel.is-collapsed:hover {
          background: #FAF9F6;
          border-color: rgba(212, 175, 55, 0.6);
        }
        .adm-fan-panel-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          width: 100%;
        }
        .adm-fan-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #C8962E;
          line-height: 1;
          transition: font-size 0.35s ease, color 0.3s ease;
        }
        .adm-fan-panel.is-active .adm-fan-num {
          font-size: 2.35rem;
          color: #F3C669;
        }
        .adm-fan-stage-badge {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          color: #F3C669;
          background: rgba(212, 175, 55, 0.16);
          border: 1px solid rgba(212, 175, 55, 0.4);
          padding: 0.28rem 0.75rem;
          border-radius: 9999px;
          opacity: 0;
          transform: translateX(6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
          white-space: nowrap;
        }
        .adm-fan-panel.is-active .adm-fan-stage-badge {
          opacity: 1;
          transform: translateX(0);
        }
        .adm-fan-panel-mid {
          margin: 0.75rem 0;
        }
        .adm-fan-panel-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.12rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.28;
          margin: 0;
          transition: font-size 0.35s ease, color 0.3s ease;
        }
        .adm-fan-panel.is-active .adm-fan-panel-title {
          font-size: 1.55rem;
          color: #FFFFFF;
        }
        .adm-fan-panel-desc {
          font-size: 0.8rem;
          color: rgba(13, 59, 30, 0.7);
          line-height: 1.55;
          margin: 0.5rem 0 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color 0.3s ease, font-size 0.3s ease;
        }
        .adm-fan-panel.is-active .adm-fan-panel-desc {
          font-size: 0.94rem;
          color: rgba(255, 255, 255, 0.9);
          -webkit-line-clamp: unset;
          display: block;
        }
        .adm-fan-panel-tag {
          display: inline-block;
          width: fit-content;
          background: #FAF9F6;
          border: 1px solid rgba(13, 59, 30, 0.1);
          color: rgba(13, 59, 30, 0.8);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
          white-space: nowrap;
          transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }
        .adm-fan-panel.is-active .adm-fan-panel-tag {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: #F3C669;
        }
        .adm-fan-active-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          width: 100%;
        }
        .adm-fan-num-active {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 2.35rem;
          font-weight: 700;
          color: #F3C669;
          line-height: 1;
        }
        .adm-fan-active-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.35rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 1rem 0 0;
          line-height: 1.25;
        }
        .adm-fan-active-desc {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.65;
          margin: 0.75rem 0 0;
        }
        .adm-fan-active-tag {
          display: inline-block;
          width: fit-content;
          margin-top: 1.25rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: #F3C669;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
        }

        /* Mobile Carousel for 4 Stages (< 1024px) */
        .adm-fan-mobile {
          display: none;
        }
        .adm-fan-mobile-card {
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.18), transparent 65%), #0D3B1E;
          border: 2px solid #D4AF37;
          border-radius: 18px;
          padding: 1.45rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 255px;
          box-shadow: 0 12px 28px rgba(13, 59, 30, 0.16);
        }

        /* Elevated Bottom Counselor Bar */
        .adm-counselor-bar {
          max-width: 1152px;
          margin: 1.75rem auto 0;
          background: #FFFFFF;
          border-radius: 18px;
          padding: 1.25rem 1.75rem;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 4px 16px rgba(13, 59, 30, 0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .adm-counselor-left {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          font-size: 0.94rem;
          color: #0D3B1E;
        }
        .adm-counselor-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.8rem 1.75rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(212, 175, 55, 0.35);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .adm-counselor-cta:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          transform: translateY(-1px);
        }

        @media (max-width: 1023px) {
          .adm-fan-desktop {
            display: none;
          }
          .adm-fan-mobile {
            display: block;
          }
          .adm-fan-mobile-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1rem;
          }
        }
        @media (max-width: 767px) {
          .adm-counselor-bar {
            padding: 1.15rem;
            flex-direction: column;
            align-items: stretch;
          }
          .adm-counselor-cta {
            width: 100%;
          }
        }

        /* Concept 2: Parent Journey Step-Tabs FAQ */
        .faq-journey-section {
          background-color: #FAF9F6;
        }
        .faq-journey-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto;
        }
        .faq-hub-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          background: #FAF9F6;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.9rem;
        }
        .faq-journey-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.9rem, 3.8vw, 2.85rem);
          font-weight: 700;
          color: #0D3B1E;
          margin: 0 0 0.65rem;
          line-height: 1.18;
        }
        .faq-journey-subtitle {
          font-size: clamp(0.95rem, 1.25vw, 1.06rem);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* 3-Stage Navigation Tabs */
        .faq-stage-tabs {
          display: flex;
          flex-direction: row;
          justify-content: center;
          gap: 0.85rem;
          margin: 2rem auto 0;
          max-width: 920px;
        }
        .faq-stage-tab {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 0.88rem 1.2rem;
          border-radius: 14px;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.12);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.22s ease;
        }
        .faq-stage-tab:hover {
          border-color: rgba(212, 175, 55, 0.55);
        }
        .faq-stage-tab.is-active {
          background: #0D3B1E;
          border-color: #D4AF37;
          color: #FFFFFF;
          box-shadow: 0 10px 24px rgba(13, 59, 30, 0.16);
        }
        .faq-tab-mobile-label {
          display: none;
        }
        .faq-tab-active-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #D4AF37;
          box-shadow: 0 0 8px rgba(212, 175, 55, 0.8);
          flex-shrink: 0;
        }

        /* Split Showcase Panel */
        .faq-showcase-grid {
          display: grid;
          grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
          gap: 1.5rem;
          max-width: 1152px;
          margin: 1.75rem auto 0;
          align-items: start;
        }
        .faq-spotlight-card {
          position: relative;
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.18), transparent 58%), #0D3B1E;
          color: #FAF9F6;
          border-radius: 18px;
          padding: 1.75rem;
          border: 1px solid rgba(212, 175, 55, 0.35);
          box-shadow: 0 16px 36px rgba(13, 59, 30, 0.18);
          overflow: hidden;
        }
        .faq-corner-bracket {
          position: absolute;
          width: 18px;
          height: 18px;
          pointer-events: none;
        }
        .faq-corner-bracket.is-tl {
          top: 12px;
          left: 12px;
          border-top: 2px solid rgba(212, 175, 55, 0.5);
          border-left: 2px solid rgba(212, 175, 55, 0.5);
        }
        .faq-corner-bracket.is-br {
          bottom: 12px;
          right: 12px;
          border-bottom: 2px solid rgba(212, 175, 55, 0.5);
          border-right: 2px solid rgba(212, 175, 55, 0.5);
        }
        .faq-spotlight-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.3rem 0.8rem;
          border-radius: 9999px;
          background: rgba(212, 175, 55, 0.16);
          border: 1px solid rgba(212, 175, 55, 0.4);
          color: #F3C669;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          margin-bottom: 1rem;
        }
        .faq-spotlight-title {
          font-size: 1.45rem;
          font-weight: 800;
          color: #F3C669;
          margin: 0 0 0.75rem;
          line-height: 1.25;
        }
        .faq-spotlight-copy {
          font-size: 0.92rem;
          color: #E2ECE4;
          line-height: 1.65;
          margin: 0 0 1.25rem;
        }
        .faq-spotlight-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem 0.85rem;
          margin-bottom: 1.45rem;
        }
        .faq-spotlight-tag {
          font-size: 0.78rem;
          font-weight: 600;
          color: #F7DB7A;
        }
        .faq-spotlight-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.85rem 1.35rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .faq-spotlight-cta:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          transform: translateY(-1px);
        }

        /* Right Accordion Cards */
        .faq-cards-stack {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }
        .faq-q-card {
          background: #FFFFFF;
          border-radius: 14px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 4px 14px rgba(13, 59, 30, 0.04);
          overflow: hidden;
          transition: border-color 0.22s ease, box-shadow 0.22s ease;
        }
        .faq-q-card.is-open {
          border-left: 4px solid #D4AF37;
          box-shadow: 0 10px 26px rgba(13, 59, 30, 0.08);
        }
        .faq-q-trigger {
          width: 100%;
          padding: 1.15rem 1.3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          text-align: left;
          cursor: pointer;
        }
        .faq-q-left {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          min-width: 0;
        }
        .faq-q-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #D4AF37;
          flex-shrink: 0;
        }
        .faq-q-text {
          font-family: var(--font-heading);
          font-size: clamp(0.95rem, 1.4vw, 1.04rem);
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.38;
        }
        .faq-q-chevron {
          color: #0D3B1E;
          flex-shrink: 0;
          transition: transform 0.22s ease, color 0.22s ease;
        }
        .faq-q-card.is-open .faq-q-chevron {
          transform: rotate(180deg);
          color: #D4AF37;
        }
        .faq-q-body {
          padding: 0 1.3rem 1.25rem 2.3rem;
        }
        .faq-q-answer {
          font-size: 0.93rem;
          color: var(--text-body);
          line-height: 1.68;
          margin: 0 0 0.85rem;
        }
        .faq-q-checks {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 0.85rem;
        }
        .faq-q-check-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          font-weight: 700;
          color: #0D3B1E;
          background: #FAF9F6;
          border: 1px solid rgba(13, 59, 30, 0.1);
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
        }
        .faq-counselor-link-row {
          margin-top: 1.15rem;
          display: flex;
          justify-content: flex-end;
        }
        .faq-counselor-link {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 700;
          color: #C8962E;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .faq-counselor-link:hover {
          color: #9E7207;
          transform: translateX(2px);
        }

        @media (max-width: 960px) {
          .faq-showcase-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 767px) {
          .faq-stage-tabs {
            justify-content: flex-start;
            overflow-x: auto;
            scrollbar-width: none;
            padding-bottom: 0.25rem;
            gap: 0.55rem;
            margin-top: 1.35rem;
          }
          .faq-stage-tabs::-webkit-scrollbar {
            display: none;
          }
          .faq-stage-tab {
            flex: 0 0 auto;
            padding: 0.65rem 0.95rem;
            font-size: 0.8rem;
          }
          .faq-tab-desktop-label {
            display: none;
          }
          .faq-tab-mobile-label {
            display: inline;
          }
          .faq-spotlight-card {
            padding: 1.35rem;
          }
          .faq-q-trigger {
            padding: 1rem;
          }
          .faq-q-body {
            padding: 0 1rem 1.05rem 1.85rem;
          }
          .faq-counselor-link-row {
            justify-content: flex-start;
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
