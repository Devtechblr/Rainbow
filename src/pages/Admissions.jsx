 import React, { useState, useRef } from 'react';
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
  Check,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { schoolInfo, admissionSteps, admissionDocuments, faqs } from '../data/schoolData';
import SectionHeader from '../components/SectionHeader';
import SubpageHero from '../components/SubpageHero';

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
  const [activeDocTab, setActiveDocTab] = useState('identity');
  const [activeFaqStage, setActiveFaqStage] = useState('academics');
  const fanMobileTrackRef = useRef(null);

  const scrollMobileSlideToCenter = (index) => {
    const track = fanMobileTrackRef.current;
    const targetBtn = track?.children?.[index];
    if (!track || !targetBtn) return;
    const targetLeft = targetBtn.offsetLeft - (track.clientWidth - targetBtn.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  };

  const stepMobileStage = (direction) => {
    const currentIdx = journeyStages.findIndex((s) => s.num === activeStage);
    const nextIdx = Math.max(0, Math.min(journeyStages.length - 1, currentIdx + direction));
    const nextStage = journeyStages[nextIdx];
    if (!nextStage) return;
    setActiveStage(nextStage.num);
    scrollMobileSlideToCenter(nextIdx);
  };

  const mobileDocGroups = {
    identity: [
      {
        idx: 0,
        title: 'Birth Certificate',
        sub: 'Original / Attested copy',
        desktopSub: "Original / Attested copy of the child's birth certificate"
      },
      {
        idx: 1,
        title: 'Aadhaar Cards',
        sub: 'Student & Parent',
        desktopSub: "Copies of student's and parents' Aadhaar cards"
      },
      {
        idx: 2,
        title: 'Progress Report Card',
        sub: 'Previous Year (Grade 1+)',
        desktopSub: "Previous academic year's report card (Grade 1 & above)"
      },
      {
        idx: 3,
        title: 'Transfer Certificate (TC)',
        sub: 'Counter-signed (Grade 2+)',
        desktopSub: 'Original TC counter-signed by authority (Grade 2 & above)'
      }
    ],
    photos: [
      {
        idx: 4,
        title: 'Student Photographs',
        sub: '4 recent passport-size',
        desktopSub: '4 recent passport-size photographs of the student'
      },
      {
        idx: 5,
        title: 'Parent Photographs',
        sub: '2 passport-size per parent',
        desktopSub: '2 passport-size photographs of each parent / guardian'
      },
      {
        idx: 6,
        title: 'Residence Proof',
        sub: 'Electricity bill, Passport, or Rental',
        desktopSub: 'Electricity bill, Passport, or Rental agreement'
      },
      {
        idx: 7,
        title: 'Medical Record',
        sub: 'Immunization summary',
        desktopSub: 'Immunization / Medical Record summary'
      }
    ]
  };

  const identityCheckedCount = mobileDocGroups.identity.filter((d) => !!checkedDocs[d.idx]).length;
  const photosCheckedCount = mobileDocGroups.photos.filter((d) => !!checkedDocs[d.idx]).length;
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const faqTabsRef = useRef(null);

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
  const allDocsReady = checkedCount === admissionDocuments.length;
  const schoolMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Rainbow+Innovative+Academy+Erappa+Garden+Budigere+Cross+Konadasapura+Bengaluru+560049';

  return (
    <div style={{ position: 'relative', overflowX: 'hidden' }}>
      {/* ==========================================================================
          1. ATMOSPHERIC EDITORIAL HERO
          ========================================================================== */}
      <SubpageHero
        pageLabel="Admissions"
        eyebrow="Admissions Open 2026–2027 · Bengaluru"
        titleLead="Where Curious Minds"
        titleAccent="Begin Their Journey"
        subtitle="A warm, supportive, and transparent admission process from Nursery through Class 10. We invite your family to join our thriving academic community."
        quickFacts={[
          '2026–27 Open',
          'Nursery – Class 10',
          '1:25 Ratio'
        ]}
      >
        <Link to="/apply" className="btn-coral" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem' }}>
          <GraduationCap size={19} />
          <span>Apply Online for 2026–27</span>
        </Link>

        <a
          href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}
          className="btn-outline-white"
          style={{ padding: '0.9rem 1.85rem', fontSize: '0.98rem' }}
        >
          <Phone size={17} />
          <span>Call Admissions: {schoolInfo.contact.phones[0]}</span>
        </a>
      </SubpageHero>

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

          {/* Mobile & Tablet Horizontal Sliding Fan (< 1024px) */}
          <div className="adm-fan-mobile">
            <button
              type="button"
              onClick={() => stepMobileStage(-1)}
              disabled={activeStage === journeyStages[0].num}
              className="adm-fan-mobile-arrow is-prev"
              aria-label="Previous admission stage"
            >
              <ChevronLeft size={15} strokeWidth={2.4} />
            </button>

            <div
              ref={fanMobileTrackRef}
              className="adm-fan-mobile-track"
              role="region"
              aria-label="4-Step Admission Journey"
            >
              {journeyStages.map((stage, idx) => {
                const isActive = activeStage === stage.num;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => {
                      setActiveStage(stage.num);
                      scrollMobileSlideToCenter(idx);
                    }}
                    aria-expanded={isActive}
                    className={`adm-fan-panel adm-fan-mobile-slide ${isActive ? 'is-active' : 'is-collapsed'}`}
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

            <button
              type="button"
              onClick={() => stepMobileStage(1)}
              disabled={activeStage === journeyStages[journeyStages.length - 1].num}
              className="adm-fan-mobile-arrow is-next"
              aria-label="Next admission stage"
            >
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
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
          3. AGE ELIGIBILITY MATRIX & DOCUMENT VERIFICATION DASHBOARD
          ========================================================================== */}
      <section className="section-padding section-sage">
        <div className="container">
          {/* Age Eligibility Matrix (Compact Full-Width Card) */}
          <div
            className="admissions-panel-card adm-age-card"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
              padding: 'clamp(1.25rem, 3vw, 2rem)',
              maxWidth: '1152px',
              margin: '0 auto 1.75rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <span className="badge-yellow" style={{ marginBottom: '0.65rem' }}>
                  Age Calculator &amp; Benchmarks
                </span>
                <h3 style={{ fontSize: 'clamp(1.04rem, 4vw, 1.5rem)', fontWeight: 800, color: 'var(--text-dark)', margin: 0, whiteSpace: 'nowrap' }}>
                  Age Eligibility Matrix (2026–27)
                </h3>
              </div>

              {/* Grade Selector Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {ageGuidelines.map((row) => (
                  <button
                    key={row.grade}
                    onClick={() => setSelectedGrade(row.grade)}
                    style={{
                      padding: '0.45rem 0.95rem',
                      borderRadius: '50px',
                      fontSize: '0.82rem',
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
            </div>

            {/* Selected Grade Highlight Card */}
            <motion.div
              key={selectedAgeInfo.grade}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                backgroundColor: 'var(--cream-warm)',
                borderRadius: '16px',
                padding: '1.25rem 1.5rem',
                border: '1px solid var(--border-light)',
                borderLeft: '5px solid var(--coral-vibrant)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <h4 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>
                  {selectedAgeInfo.grade}
                </h4>
                <span
                  style={{
                    backgroundColor: 'var(--coral-vibrant)',
                    color: '#FFFFFF',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    padding: '0.24rem 0.75rem',
                    borderRadius: '50px'
                  }}
                >
                  {selectedAgeInfo.age}
                </span>
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <strong>Cutoff:</strong> {selectedAgeInfo.cutoff}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-body)', flex: '1 1 280px' }}>
                <strong>Emphasis:</strong> {selectedAgeInfo.focus}
              </div>
            </motion.div>
          </div>

          {/* Desktop 2-Tab Folder & Progress Dashboard (>= 1024px) */}
          <div className="adm-docs-desktop-dashboard">
            {/* Left Column: Sticky Checklist Progress Hub (4 cols) */}
            <aside className="adm-ddoc-hub">
              <div className="adm-ddoc-hub-glow" aria-hidden="true" />

              <span className="adm-ddoc-pill">
                ✦ VERIFICATION CHECKLIST ✦
              </span>

              <h3 className="adm-ddoc-title">
                <span>Required </span>
                <span className="adm-ddoc-title-gold">Documents</span>
              </h3>

              <p className="adm-ddoc-helper">
                Check off each document as you gather it to prepare for your child&apos;s admission verification.
              </p>

              {/* Live Progress Readout */}
              <div className="adm-ddoc-progress-box">
                <div className="adm-ddoc-progress-row">
                  <span className="adm-ddoc-ready-num">
                    {checkedCount} of {admissionDocuments.length} Ready
                  </span>
                  <span className="adm-ddoc-pct">
                    {Math.round((checkedCount / admissionDocuments.length) * 100)}% Complete
                  </span>
                </div>
                <div className="adm-ddoc-track">
                  <div
                    className="adm-ddoc-fill"
                    style={{
                      width: `${Math.round((checkedCount / admissionDocuments.length) * 100)}%`
                    }}
                  />
                </div>
              </div>

              {/* Interactive 2-Tab Folder Switcher */}
              <div className="adm-ddoc-tabs" role="tablist" aria-label="Document Folders">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDocTab === 'identity'}
                  onClick={() => setActiveDocTab('identity')}
                  className={`adm-ddoc-tab ${activeDocTab === 'identity' ? 'is-active' : ''}`}
                >
                  <span>Identity &amp; Records (4)</span>
                  <span className="adm-ddoc-tab-badge">{identityCheckedCount}/4</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDocTab === 'photos'}
                  onClick={() => setActiveDocTab('photos')}
                  className={`adm-ddoc-tab ${activeDocTab === 'photos' ? 'is-active' : ''}`}
                >
                  <span>Photos &amp; Others (4)</span>
                  <span className="adm-ddoc-tab-badge">{photosCheckedCount}/4</span>
                </button>
              </div>

              <AnimatePresence>
                {allDocsReady && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 4 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="adm-ddoc-ready-box"
                  >
                    <div className="adm-doc-ready-status">
                      ✦ All documents ready for verification!
                    </div>
                    <a
                      href={schoolMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="adm-go-school-btn"
                    >
                      <MapPin size={16} aria-hidden="true" />
                      <span>Go to School</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>

            {/* Right Column: Crisp 2x2 Compact Document Grid (8 cols) */}
            <div className="adm-ddoc-right">
              <div className="adm-ddoc-topbar">
                <h4 className="adm-ddoc-active-label">
                  {activeDocTab === 'identity' ? 'Identity & Records' : 'Photos & Others'}
                </h4>

                <button
                  type="button"
                  onClick={() =>
                    setActiveDocTab(activeDocTab === 'identity' ? 'photos' : 'identity')
                  }
                  className="adm-ddoc-quick-switch"
                >
                  {activeDocTab === 'identity'
                    ? 'Switch to Photos & Others →'
                    : '← Switch to Identity & Records'}
                </button>
              </div>

              <div className="adm-ddoc-grid">
                {mobileDocGroups[activeDocTab].map((item) => {
                  const isChecked = !!checkedDocs[item.idx];
                  return (
                    <button
                      key={item.idx}
                      type="button"
                      onClick={() => toggleDoc(item.idx)}
                      aria-pressed={isChecked}
                      className={`adm-ddoc-card ${isChecked ? 'is-checked' : ''}`}
                    >
                      <span className={`adm-ddoc-checkbox ${isChecked ? 'is-checked' : ''}`}>
                        {isChecked && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="adm-ddoc-card-text">
                        <span className="adm-ddoc-card-title">{item.title}</span>
                        <span className="adm-ddoc-card-sub">{item.desktopSub}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Document Checklist (< 1024px) — Option 1: 2-Tab Compact Folder */}
          <div
            className="admissions-panel-card adm-docs-mobile-card"
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
              padding: '1.35rem'
            }}
          >
            <div className="adm-docs-mobile">
              <div className="adm-mdoc-top">
                <span className="adm-mdoc-pill">VERIFICATION CHECKLIST</span>
                <span className="adm-mdoc-ready">
                  {checkedCount} of {admissionDocuments.length} Ready
                </span>
              </div>

              <h3 className="adm-mdoc-title">Required Documents</h3>

              <div className="adm-mdoc-progress-wrap">
                <div className="adm-mdoc-progress-meta">
                  <span className="is-pct">
                    {Math.round((checkedCount / admissionDocuments.length) * 100)}% Complete
                  </span>
                  <span className="is-filled">
                    {checkedCount} of {admissionDocuments.length} filled
                  </span>
                </div>
                <div className="adm-mdoc-progress-track">
                  <div
                    className="adm-mdoc-progress-fill"
                    style={{
                      width: `${Math.round((checkedCount / admissionDocuments.length) * 100)}%`
                    }}
                  />
                </div>
              </div>

              {/* 2-Tab Segmented Pill Switcher */}
              <div className="adm-mdoc-tabs" role="tablist" aria-label="Document Categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDocTab === 'identity'}
                  onClick={() => setActiveDocTab('identity')}
                  className={`adm-mdoc-tab ${activeDocTab === 'identity' ? 'is-active' : ''}`}
                >
                  Identity &amp; Records
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDocTab === 'photos'}
                  onClick={() => setActiveDocTab('photos')}
                  className={`adm-mdoc-tab ${activeDocTab === 'photos' ? 'is-active' : ''}`}
                >
                  Photos &amp; Others
                </button>
              </div>

              {/* Compact Single-Line Document Rows */}
              <div className="adm-mdoc-list">
                {mobileDocGroups[activeDocTab].map((item) => {
                  const isChecked = !!checkedDocs[item.idx];
                  return (
                    <button
                      key={item.idx}
                      type="button"
                      onClick={() => toggleDoc(item.idx)}
                      className={`adm-mdoc-row ${isChecked ? 'is-checked' : ''}`}
                      aria-pressed={isChecked}
                    >
                      <span className={`adm-mdoc-box ${isChecked ? 'is-checked' : ''}`}>
                        {isChecked && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="adm-mdoc-row-text">
                        <span className="adm-mdoc-row-title">{item.title}</span>
                        <span className="adm-mdoc-row-sub"> · {item.sub}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {allDocsReady && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 4 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="adm-mdoc-ready-box"
                  >
                    <div className="adm-doc-ready-status is-mobile">
                      ✦ All documents ready for verification!
                    </div>
                    <a
                      href={schoolMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="adm-go-school-btn"
                    >
                      <MapPin size={16} aria-hidden="true" />
                      <span>Go to School</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tap-Switch Hint Footer */}
              <div className="adm-mdoc-footer">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDocTab(activeDocTab === 'identity' ? 'photos' : 'identity')
                  }
                  className="adm-mdoc-switch-link"
                >
                  {activeDocTab === 'identity'
                    ? 'View Photos & Others →'
                    : '← Back to Identity & Records'}
                </button>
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
          <div className="ria-mobile-scroll-box" style={{ maxWidth: '920px', margin: '0 auto' }}>
            <div ref={faqTabsRef} className="faq-stage-tabs" role="tablist" aria-label="FAQ Journey Stages" style={{ flex: 1, minWidth: 0 }}>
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

            <button
              type="button"
              onClick={() => {
                if (faqTabsRef.current) {
                  faqTabsRef.current.scrollBy({ left: 160, behavior: 'smooth' });
                }
              }}
              className="ria-mobile-scroll-arrow"
              aria-label="Scroll FAQ stages right"
              style={{ marginTop: '1.35rem' }}
            >
              <ChevronRight size={16} />
            </button>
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
        /* Desktop 2-Tab Folder & Progress Dashboard (>= 1024px) */
        .adm-docs-desktop-dashboard {
          max-width: 1152px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
          gap: 2.25rem;
          align-items: start;
        }
        .adm-ddoc-hub {
          position: sticky;
          top: 6rem;
          background: #0D3B1E;
          color: #FFFFFF;
          border-radius: 24px;
          padding: 1.4rem;
          border: 1px solid rgba(212, 175, 55, 0.4);
          box-shadow: 0 20px 44px rgba(13, 59, 30, 0.2);
          overflow: hidden;
        }
        .adm-ddoc-hub-glow {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.26) 0%, transparent 70%);
          pointer-events: none;
        }
        .adm-ddoc-pill {
          display: inline-block;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #F3C669;
          font-family: var(--font-heading);
          font-size: 0.64rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 0.28rem 0.75rem;
          border-radius: 9999px;
          position: relative;
          z-index: 1;
        }
        .adm-ddoc-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.85rem;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.18;
          margin: 0.95rem 0 0;
          position: relative;
          z-index: 1;
        }
        .adm-ddoc-title-gold {
          background: linear-gradient(90deg, #F5C76B 0%, #D4AF37 50%, #B8860B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .adm-ddoc-helper {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.6;
          margin: 0.65rem 0 0;
          position: relative;
          z-index: 1;
        }
        .adm-ddoc-progress-box {
          margin-top: 1.4rem;
          padding-top: 1.2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          position: relative;
          z-index: 1;
        }
        .adm-ddoc-progress-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .adm-ddoc-ready-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #F3C669;
        }
        .adm-ddoc-pct {
          font-size: 0.76rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.82);
        }
        .adm-ddoc-track {
          height: 10px;
          width: 100%;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 9999px;
          overflow: hidden;
          margin-top: 0.7rem;
        }
        .adm-ddoc-fill {
          height: 100%;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          transition: width 0.3s ease-out;
        }
        .adm-ddoc-tabs {
          margin-top: 1.4rem;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          position: relative;
          z-index: 1;
        }
        .adm-ddoc-tab {
          width: 100%;
          padding: 0.7rem 1rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-heading);
          font-size: 0.86rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.76);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .adm-ddoc-tab:hover {
          border-color: rgba(212, 175, 55, 0.45);
        }
        .adm-ddoc-tab.is-active {
          background: rgba(212, 175, 55, 0.16);
          border-color: #D4AF37;
          color: #FFFFFF;
          font-weight: 600;
        }
        .adm-ddoc-tab-badge {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.12);
          color: #F3C669;
        }
        .adm-ddoc-ready-box {
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          position: relative;
          z-index: 1;
        }
        .adm-mdoc-ready-box {
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid rgba(13, 59, 30, 0.1);
        }
        .adm-doc-ready-status {
          font-family: var(--font-heading);
          font-size: 0.74rem;
          font-weight: 700;
          color: #F3C669;
          text-align: center;
          margin-bottom: 0.65rem;
          letter-spacing: 0.02em;
        }
        .adm-doc-ready-status.is-mobile {
          color: #0D3B1E;
        }
        .adm-go-school-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.78rem 1.25rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.88rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 18px rgba(212, 175, 55, 0.35);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .adm-go-school-btn:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          transform: translateY(-1px);
          box-shadow: 0 8px 22px rgba(212, 175, 55, 0.45);
        }

        /* Right Column 2x2 Grid */
        .adm-ddoc-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 0.75rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid rgba(13, 59, 30, 0.1);
        }
        .adm-ddoc-active-label {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.32rem;
          font-weight: 700;
          color: #0D3B1E;
          margin: 0;
        }
        .adm-ddoc-quick-switch {
          font-family: var(--font-heading);
          font-size: 0.78rem;
          font-weight: 600;
          color: #B8860B;
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .adm-ddoc-quick-switch:hover {
          color: #0D3B1E;
        }
        .adm-ddoc-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .adm-ddoc-card {
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.12);
          border-radius: 16px;
          padding: 1rem;
          min-height: 94px;
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          text-align: left;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(13, 59, 30, 0.04);
          transition: all 0.2s ease;
        }
        .adm-ddoc-card:hover {
          border-color: rgba(212, 175, 55, 0.7);
          box-shadow: 0 8px 20px rgba(13, 59, 30, 0.08);
        }
        .adm-ddoc-card.is-checked {
          background: rgba(13, 59, 30, 0.05);
          border-color: rgba(13, 59, 30, 0.35);
          box-shadow: inset 0 1px 4px rgba(13, 59, 30, 0.06);
        }
        .adm-ddoc-checkbox {
          width: 20px;
          height: 20px;
          border-radius: 6px;
          border: 1.5px solid rgba(13, 59, 30, 0.25);
          background: #FFFFFF;
          color: #D4AF37;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
          transition: all 0.2s ease;
        }
        .adm-ddoc-checkbox.is-checked {
          background: #0D3B1E;
          border-color: #0D3B1E;
        }
        .adm-ddoc-card-text {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          min-width: 0;
        }
        .adm-ddoc-card-title {
          font-family: var(--font-heading);
          font-size: 0.96rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.3;
        }
        .adm-ddoc-card.is-checked .adm-ddoc-card-title {
          text-decoration: line-through;
          color: rgba(13, 59, 30, 0.6);
        }
        .adm-ddoc-card-sub {
          font-size: 0.82rem;
          color: rgba(13, 59, 30, 0.72);
          line-height: 1.45;
        }

        /* Mobile Document Checklist (Option 1: 2-Tab Compact Folder) */
        .adm-docs-mobile-card,
        .adm-docs-mobile {
          display: none;
        }
        @media (max-width: 1023px) {
          .adm-docs-desktop-dashboard {
            display: none;
          }
          .adm-docs-mobile-card,
          .adm-docs-mobile {
            display: block;
          }
        }
        @media (max-width: 1023px) {
          .adm-mdoc-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
          }
          .adm-mdoc-pill {
            background: #FAF9F6;
            border: 1px solid rgba(212, 175, 55, 0.6);
            color: #B8860B;
            font-family: var(--font-heading);
            font-size: 0.64rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            padding: 0.25rem 0.7rem;
            border-radius: 9999px;
          }
          .adm-mdoc-ready {
            font-size: 0.76rem;
            font-weight: 600;
            color: rgba(13, 59, 30, 0.72);
          }
          .adm-mdoc-title {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 1.5rem;
            font-weight: 700;
            color: #0D3B1E;
            margin: 0.65rem 0 0;
            letter-spacing: -0.015em;
          }
          .adm-mdoc-progress-wrap {
            margin-top: 0.75rem;
          }
          .adm-mdoc-progress-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 0.74rem;
            margin-bottom: 0.35rem;
          }
          .adm-mdoc-progress-meta .is-pct {
            font-weight: 600;
            color: #0D3B1E;
          }
          .adm-mdoc-progress-meta .is-filled {
            color: rgba(13, 59, 30, 0.6);
          }
          .adm-mdoc-progress-track {
            height: 8px;
            width: 100%;
            background: rgba(13, 59, 30, 0.1);
            border-radius: 9999px;
            overflow: hidden;
          }
          .adm-mdoc-progress-fill {
            height: 100%;
            border-radius: 9999px;
            background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
            transition: width 0.3s ease-out;
          }
          .adm-mdoc-tabs {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.25rem;
            padding: 0.25rem;
            background: rgba(13, 59, 30, 0.06);
            border: 1px solid rgba(13, 59, 30, 0.1);
            border-radius: 9999px;
            margin-top: 1rem;
          }
          .adm-mdoc-tab {
            padding: 0.5rem 0.6rem;
            border-radius: 9999px;
            font-family: var(--font-heading);
            font-size: 0.76rem;
            font-weight: 500;
            color: rgba(13, 59, 30, 0.75);
            background: transparent;
            border: 1px solid transparent;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .adm-mdoc-tab.is-active {
            background: #0D3B1E;
            color: #FFFFFF;
            border-color: rgba(212, 175, 55, 0.4);
            font-weight: 600;
            box-shadow: 0 2px 8px rgba(13, 59, 30, 0.15);
          }
          .adm-mdoc-list {
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            margin-top: 1rem;
          }
          .adm-mdoc-row {
            width: 100%;
            padding: 0.65rem 0.85rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 0.72rem;
            background: #FFFFFF;
            border: 1px solid rgba(13, 59, 30, 0.12);
            text-align: left;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .adm-mdoc-row.is-checked {
            background: rgba(13, 59, 30, 0.05);
            border-color: rgba(13, 59, 30, 0.3);
          }
          .adm-mdoc-box {
            width: 20px;
            height: 20px;
            border-radius: 6px;
            border: 1.5px solid rgba(13, 59, 30, 0.25);
            background: #FFFFFF;
            color: #FFFFFF;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            transition: all 0.2s ease;
          }
          .adm-mdoc-box.is-checked {
            background: #0D3B1E;
            border-color: #0D3B1E;
          }
          .adm-mdoc-row-text {
            font-size: 0.82rem;
            line-height: 1.35;
            color: #0D3B1E;
            min-width: 0;
          }
          .adm-mdoc-row-title {
            font-weight: 700;
          }
          .adm-mdoc-row.is-checked .adm-mdoc-row-title {
            text-decoration: line-through;
            opacity: 0.68;
          }
          .adm-mdoc-row-sub {
            font-size: 0.76rem;
            color: rgba(13, 59, 30, 0.68);
          }
          .adm-mdoc-footer {
            margin-top: 0.95rem;
            text-align: center;
          }
          .adm-mdoc-switch-link {
            font-family: var(--font-heading);
            font-size: 0.76rem;
            font-weight: 600;
            color: rgba(13, 59, 30, 0.68);
            cursor: pointer;
            transition: color 0.2s ease;
          }
          .adm-mdoc-switch-link:hover {
            color: #B8860B;
          }
        }

        /* Concept 3: Expanding Horizontal Fan (4-Step Admission Journey) */
        .adm-fan-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 1.75rem;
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
          height: 275px;
          align-items: stretch;
        }
        .adm-fan-panel {
          border-radius: 18px;
          padding: 1.35rem;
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
          flex: 2.1 1 0;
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

        /* Mobile Horizontal Sliding Fan (< 1024px) */
        .adm-fan-mobile {
          display: none;
          position: relative;
        }
        .adm-fan-mobile-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 6;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.94);
          border: 1px solid rgba(212, 175, 55, 0.65);
          color: #0D3B1E;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(13, 59, 30, 0.16);
          cursor: pointer;
          transition: opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
        }
        .adm-fan-mobile-arrow.is-prev {
          left: -4px;
        }
        .adm-fan-mobile-arrow.is-next {
          right: -4px;
        }
        .adm-fan-mobile-arrow:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .adm-fan-mobile-track {
          display: flex;
          gap: 0.85rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 0.35rem 0.25rem 0.75rem;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .adm-fan-mobile-track::-webkit-scrollbar {
          display: none;
        }
        .adm-fan-mobile-slide {
          flex: 0 0 80%;
          scroll-snap-align: center;
          height: 255px;
          padding: 1.25rem;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.28s ease,
            border-color 0.28s ease,
            box-shadow 0.28s ease;
        }
        .adm-fan-mobile-slide.is-active {
          flex: 0 0 80%;
          transform: scale(1);
        }
        .adm-fan-mobile-slide.is-collapsed {
          flex: 0 0 80%;
          transform: scale(0.96);
        }
        .adm-fan-mobile-slide .adm-fan-num {
          font-size: 1.95rem;
        }
        .adm-fan-mobile-slide .adm-fan-panel-title {
          font-size: 1.25rem;
        }
        .adm-fan-mobile-slide .adm-fan-panel-desc {
          display: block;
          -webkit-line-clamp: unset;
          font-size: 0.86rem;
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
          margin: 1.35rem auto 0;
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
          margin: 1.25rem auto 0;
          align-items: start;
        }
        .faq-spotlight-card {
          position: relative;
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.18), transparent 58%), #0D3B1E;
          color: #FAF9F6;
          border-radius: 18px;
          padding: 1.4rem;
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
