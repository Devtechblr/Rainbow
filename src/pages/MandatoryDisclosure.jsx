import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Building2,
  Users,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  GraduationCap,
  MapPin,
  FileCheck,
  Copy,
  Check,
  Award,
  Tv,
  FlaskConical,
  Cpu,
  Activity,
  Bus,
  Droplets,
  Calendar,
  Mail,
  Phone,
  UserCheck,
  HeartHandshake,
  ChevronRight
} from 'lucide-react';
import { schoolInfo, mandatoryDisclosureData } from '../data/schoolData';
import MobileCardCarousel from '../components/MobileCardCarousel';

const sectionNavItems = [
  { id: 'section-a', code: 'A', title: 'General Info', icon: Building2 },
  { id: 'section-b', code: 'B', title: 'Compliance Documents', icon: FileCheck },
  { id: 'section-c', code: 'C', title: 'Academics & Fees', icon: BookOpen },
  { id: 'section-d', code: 'D', title: 'Faculty & Ratios', icon: Users },
  { id: 'section-e', code: 'E', title: 'Infrastructure', icon: ShieldCheck }
];

const feeTiers = [
  {
    name: 'Pre-Primary',
    grades: 'Pre-Nursery – UKG',
    highlights: [
      'Montessori play-way learning kits',
      'Smart-board multimedia access',
      'Phonic materials & sensory play',
      'Co-curricular foundation activities'
    ]
  },
  {
    name: 'Primary',
    grades: 'Classes 1 – 5',
    highlights: [
      'CBSE foundational curriculum delivery',
      'Computer lab & digital instruction',
      'Structured sports & physical education',
      'Library resource hub & creative arts'
    ]
  },
  {
    name: 'Middle School',
    grades: 'Classes 6 – 8',
    highlights: [
      'Integrated science lab practicals',
      'Dedicated IT & coding workstations',
      'Olympiad foundation modules',
      'Student club & leadership mentorship'
    ]
  },
  {
    name: 'Secondary School',
    grades: 'Classes 9 – 10',
    highlights: [
      'Comprehensive AISSE CBSE curriculum',
      'Advanced science lab consumables',
      'Preparatory board mock assessments',
      'Personalized academic mentoring'
    ]
  }
];

const infraIcons = [
  MapPin,
  Tv,
  FlaskConical,
  Cpu,
  BookOpen,
  Activity,
  Bus,
  ShieldCheck,
  Droplets
];

export const MandatoryDisclosure = () => {
  const [activeSection, setActiveSection] = useState('section-a');
  const [copiedKey, setCopiedKey] = useState(null);
  const mobileTocRef = useRef(null);

  const scrollTocRight = () => {
    if (mobileTocRef.current) {
      mobileTocRef.current.scrollBy({ left: 160, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = 150;
      let current = 'section-a';
      for (const item of sectionNavItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = (key, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const CopyBtn = ({ copyId, value, label }) => {
    const isCopied = copiedKey === copyId;
    return (
      <button
        type="button"
        onClick={() => handleCopy(copyId, value)}
        className={`md-copy-btn ${isCopied ? 'is-copied' : ''}`}
        aria-label={`Copy ${label}`}
        title={`Copy ${label}`}
      >
        {isCopied ? <Check size={13} /> : <Copy size={13} />}
        <span>{isCopied ? 'Copied' : 'Copy'}</span>
      </button>
    );
  };

  return (
    <div className="md-page">
      {/* ==========================================================================
          1. STATUTORY HERO HEADER (Deep Forest Green #0D3B1E + Architectural Grid)
          ========================================================================== */}
      <section className="md-hero">
        <div className="md-hero-texture" aria-hidden="true" />
        <div className="container md-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="md-hero-badge-wrap"
          >
            <span className="badge-dark-yellow">
              <ShieldCheck size={15} color="var(--yellow-sunshine)" />
              <span>CBSE SARAS Appendix-IX Mandatory Public Disclosure</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="md-hero-title"
          >
            Official Statutory Records &amp; Compliances
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="md-hero-subtitle"
          >
            Statutory records, government recognitions, architectural parameters, and academic
            oversight in full compliance with the Central Board of Secondary Education.
          </motion.p>
        </div>
      </section>

      {/* ==========================================================================
          2. OVERLAPPING 4 KEY METRICS STRIP
          ========================================================================== */}
      <section className="md-metrics-band">
        <div className="container">
          <div className="md-metrics-grid">
            {[
              {
                label: 'CBSE Affiliation No',
                value: schoolInfo.affiliation.affiliationNo,
                note: 'Secondary Stage',
                icon: ShieldCheck
              },
              {
                label: 'Official School Code',
                value: schoolInfo.affiliation.schoolCode,
                note: 'State Registered',
                icon: FileCheck
              },
              {
                label: 'Managing Trust',
                value: 'RIA Educational Trust',
                note: 'Registered Society',
                icon: Building2
              },
              {
                label: 'Affiliation Status',
                value: 'Active & In Good Standing',
                note: 'Up to Class 10',
                icon: Award
              }
            ].map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={idx} className="md-metric-card">
                  <div className="md-metric-head">
                    <span className="md-metric-icon">
                      <IconComp size={15} />
                    </span>
                    <span className="md-metric-label">{stat.label}</span>
                  </div>
                  <div className="md-metric-body">
                    <div className="md-metric-value">{stat.value}</div>
                    <div className="md-metric-note">{stat.note}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================================
          3. MAIN COMPLIANCE PORTAL (Sticky Left TOC Sidebar + Structured Sections)
          ========================================================================== */}
      <section className="md-portal-section">
        <div className="container">
          {/* Mobile/Tablet Horizontal Scrollable TOC Pills (<= 1024px) */}
          <div className="md-mobile-toc-wrap">
            <div className="md-mobile-toc-scroll-box">
              <div
                ref={mobileTocRef}
                className="md-mobile-toc"
                role="navigation"
                aria-label="Disclosure Sections"
              >
                {sectionNavItems.map((item) => {
                  const isActive = activeSection === item.id;
                  const IconComp = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`md-mobile-pill ${isActive ? 'is-active' : ''}`}
                    >
                      <IconComp size={15} />
                      <span>
                        {item.code}. {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={scrollTocRight}
                className="md-mobile-toc-arrow"
                aria-label="Scroll sections right"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="md-mobile-toc-caption" aria-hidden="true">
              <span>Slide for more sections</span>
              <ChevronRight size={13} />
            </div>
          </div>

          <div className="md-layout-grid">
            {/* Desktop Sticky Left-Hand Navigation Rail (>= 1025px) */}
            <aside className="md-sidebar" aria-label="Appendix-IX Sections">
              <div className="md-sidebar-card">
                <div className="md-sidebar-header">
                  <span className="md-sidebar-eyebrow">APPENDIX-IX INDEX</span>
                  <span className="md-sidebar-sub">5 Statutory Sections</span>
                </div>

                <nav className="md-sidebar-nav">
                  {sectionNavItems.map((item) => {
                    const isActive = activeSection === item.id;
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`md-sidebar-link ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="md-sidebar-code">{item.code}</span>
                        <IconComp size={16} className="md-sidebar-icon" />
                        <span className="md-sidebar-label">{item.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="md-sidebar-footer">
                  <a
                    href="https://saras.cbse.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md-sidebar-verify"
                  >
                    <span>CBSE SARAS Portal</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Main Compliance Content */}
            <div className="md-content-stack">
              {/* ====================================================================
                  SECTION A: GENERAL INSTITUTIONAL INFORMATION (Editorial Bento Grid)
                  ==================================================================== */}
              <section id="section-a" className="md-section-block">
                <div className="md-section-head">
                  <span className="md-section-tag">Section A</span>
                  <h2 className="md-section-title">General Institutional Information</h2>
                </div>

                {/* Primary Highlight Cards (Deep Forest Green + Gold) */}
                <div className="md-a-primary-grid">
                  <div className="md-a-primary-card">
                    <div className="md-a-watermark" aria-hidden="true" />
                    <span className="md-a-primary-label">Name of the School</span>
                    <div className="md-a-primary-value">Rainbow Innovative Academy</div>
                  </div>

                  <div className="md-a-primary-card">
                    <div className="md-a-watermark" aria-hidden="true" />
                    <span className="md-a-primary-label">CBSE Affiliation Number</span>
                    <div className="md-cell-copy-row">
                      <span className="md-a-primary-value">831372</span>
                      <CopyBtn copyId="aff" value="831372" label="Affiliation Number" />
                    </div>
                  </div>

                  <div className="md-a-primary-card">
                    <div className="md-a-watermark" aria-hidden="true" />
                    <span className="md-a-primary-label">School Code</span>
                    <div className="md-cell-copy-row">
                      <span className="md-a-primary-value">46162</span>
                      <CopyBtn copyId="code" value="46162" label="School Code" />
                    </div>
                  </div>
                </div>

                {/* Secondary Detail Cards (Warm Ivory + 4px Left Green Border + Top-Right Icon) */}
                <div className="md-a-secondary-grid">
                  {[
                    {
                      label: 'Complete Address',
                      value: mandatoryDisclosureData.generalInfo[3].value,
                      icon: MapPin,
                      spanTwo: true
                    },
                    {
                      label: 'Principal Name & Qualification',
                      value: mandatoryDisclosureData.generalInfo[4].value,
                      icon: UserCheck
                    },
                    {
                      label: 'School Official Email',
                      value: mandatoryDisclosureData.generalInfo[5].value,
                      icon: Mail,
                      isEmail: true
                    },
                    {
                      label: 'Admissions & Desk Contact',
                      value: mandatoryDisclosureData.generalInfo[6].value,
                      icon: Phone
                    },
                    {
                      label: 'Trust / Society Governing Body',
                      value: mandatoryDisclosureData.generalInfo[7].value,
                      icon: Building2
                    },
                    {
                      label: 'Affiliation Status',
                      value: mandatoryDisclosureData.generalInfo[8].value,
                      icon: ShieldCheck
                    },
                    {
                      label: 'Academic Session Period',
                      value: mandatoryDisclosureData.generalInfo[9].value,
                      icon: Calendar
                    }
                  ].map((item, idx) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={idx}
                        className={`md-a-sec-card ${item.spanTwo ? 'is-wide' : ''}`}
                      >
                        <div className="md-a-sec-top">
                          <span className="md-a-sec-label">{item.label}</span>
                          <span className="md-a-sec-icon">
                            <IconComp size={16} />
                          </span>
                        </div>
                        {item.isEmail ? (
                          <div className="md-cell-copy-row md-email-row">
                            <a href={`mailto:${item.value}`} className="md-a-sec-val md-email-text">
                              {item.value}
                            </a>
                            <CopyBtn copyId="email" value={item.value} label="Official Email" />
                          </div>
                        ) : (
                          <div className="md-a-sec-val">{item.value}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ====================================================================
                  SECTION B: DOCUMENTS & STATUTORY COMPLIANCE CERTIFICATES
                  ==================================================================== */}
              <section id="section-b" className="md-section-block">
                <div className="md-section-head">
                  <span className="md-section-tag">Section B</span>
                  <h2 className="md-section-title">
                    Documents &amp; Statutory Compliance Certificates
                  </h2>
                  <p className="md-section-desc">
                    All statutory documents have been submitted to and vetted by the CBSE SARAS
                    inspection committee. Certified original physical copies are maintained in the
                    Principal&apos;s Office for public inspection.
                  </p>
                </div>

                <MobileCardCarousel className="md-docs-grid" label="Compliance Documents">
                  {mandatoryDisclosureData.documents.map((doc, idx) => (
                    <div key={doc.id} className="md-doc-card">
                      {/* Bold Warm Gold Left Ribbon Index Tab */}
                      <div className="md-doc-ribbon" aria-hidden="true">
                        <span>0{idx + 1}</span>
                      </div>

                      {/* Subtle Diagonal Watermark Seal */}
                      <ShieldCheck size={96} className="md-doc-watermark" aria-hidden="true" />

                      <div className="md-doc-body">
                        <div className="md-doc-top">
                          <span className="md-doc-verify-tag">Official Certificate</span>
                          <span className="md-doc-status-pill">
                            <span className="md-status-glow-dot" aria-hidden="true" />
                            <span>{doc.status}</span>
                          </span>
                        </div>

                        <h3 className="md-doc-title">{doc.title}</h3>

                        <div className="md-doc-divider" aria-hidden="true" />

                        <p className="md-doc-meta">
                          <strong>Authority:</strong> {doc.authority} · <em>{doc.note}</em>
                        </p>
                      </div>
                    </div>
                  ))}
                </MobileCardCarousel>

                <div className="md-inspection-notice">
                  <ShieldCheck size={24} className="md-notice-icon" />
                  <div className="md-notice-text">
                    <strong>Physical Document Inspection Notice:</strong> Certified original
                    documents are open for inspection by parents and guardians at the Administrative
                    Desk, Rainbow Innovative Academy, Erappa Garden, Konadasapura, Bengaluru –
                    560049 during office hours (Mon–Sat: 8:30 AM – 4:30 PM).
                  </div>
                </div>
              </section>

              {/* ====================================================================
                  SECTION C: FEE STRUCTURE GUIDELINES & STATUTORY OVERSIGHT BODIES
                  ==================================================================== */}
              <section id="section-c" className="md-section-block">
                <div className="md-section-head">
                  <span className="md-section-tag">Section C</span>
                  <h2 className="md-section-title">
                    Fee Structure, Academic Calendar &amp; Committees
                  </h2>
                </div>

                <h3 className="md-subhead">
                  1. Approved Fee Structure Guidelines (Session 2026–2027)
                </h3>

                <MobileCardCarousel className="md-fee-grid" label="Fee Structure Guidelines">
                  {feeTiers.map((tier, idx) => (
                    <div key={idx} className="md-fee-card">
                      <div className="md-fee-card-header">
                        <span className="md-fee-grade-badge">{tier.grades}</span>
                        <h4 className="md-fee-name">{tier.name}</h4>
                      </div>
                      <ul className="md-fee-list">
                        {tier.highlights.map((bullet, bIdx) => (
                          <li key={bIdx}>
                            <CheckCircle2 size={14} className="md-fee-check" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </MobileCardCarousel>

                {/* Academic Calendar & Board Results Callout Strip */}
                <div className="md-academic-strip">
                  <div className="md-academic-item">
                    <span className="md-academic-label">Academic Calendar (2026–2027)</span>
                    <p>{mandatoryDisclosureData.academicsAndCommittees.academicCalendar}</p>
                  </div>
                  <div className="md-academic-item">
                    <span className="md-academic-label">CBSE Board Results</span>
                    <p>{mandatoryDisclosureData.academicsAndCommittees.boardResults}</p>
                  </div>
                </div>

                <h3 className="md-subhead">2. Statutory Oversight Bodies</h3>

                <div className="md-committees-grid">
                  <div className="md-committee-card">
                    <div className="md-committee-head">
                      <span className="md-committee-icon">
                        <Users size={18} />
                      </span>
                      <h4>School Management Committee (SMC)</h4>
                    </div>
                    <p>{mandatoryDisclosureData.academicsAndCommittees.smc}</p>
                  </div>

                  <div className="md-committee-card">
                    <div className="md-committee-head">
                      <span className="md-committee-icon">
                        <GraduationCap size={18} />
                      </span>
                      <h4>Parent-Teacher Association (PTA)</h4>
                    </div>
                    <p>{mandatoryDisclosureData.academicsAndCommittees.pta}</p>
                  </div>
                </div>
              </section>

              {/* ====================================================================
                  SECTION D: TEACHING FACULTY & TEACHER-STUDENT RATIO
                  ==================================================================== */}
              <section id="section-d" className="md-section-block">
                <div className="md-section-head">
                  <span className="md-section-tag">Section D</span>
                  <h2 className="md-section-title">
                    Teaching Faculty &amp; Teacher-Student Ratio
                  </h2>
                </div>

                <div className="md-faculty-layout">
                  {/* Spotlight Card: 1:25 Teacher-Student Ratio */}
                  <div className="md-ratio-spotlight">
                    <span className="md-ratio-eyebrow">OPTIMAL MENTORSHIP</span>
                    <div className="md-ratio-number">
                      {mandatoryDisclosureData.staffDetails.teacherStudentRatio}
                    </div>
                    <div className="md-ratio-label">Teacher-Student Ratio</div>
                    <p className="md-ratio-desc">
                      {mandatoryDisclosureData.staffDetails.facultyCadre}
                    </p>
                  </div>

                  {/* 3 Clean Supporting Staff Cards */}
                  <MobileCardCarousel className="md-faculty-cards" label="Faculty Profiles">
                    <div className="md-faculty-card">
                      <div className="md-faculty-icon">
                        <UserCheck size={18} />
                      </div>
                      <div>
                        <span className="md-faculty-role">Principal</span>
                        <div className="md-faculty-val">
                          {mandatoryDisclosureData.staffDetails.principal}
                        </div>
                      </div>
                    </div>

                    <div className="md-faculty-card">
                      <div className="md-faculty-icon">
                        <HeartHandshake size={18} />
                      </div>
                      <div>
                        <span className="md-faculty-role">Special Educator</span>
                        <div className="md-faculty-val">
                          {mandatoryDisclosureData.staffDetails.specialEducator}
                        </div>
                      </div>
                    </div>

                    <div className="md-faculty-card">
                      <div className="md-faculty-icon">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <span className="md-faculty-role">Wellness &amp; Counselor</span>
                        <div className="md-faculty-val">
                          {mandatoryDisclosureData.staffDetails.wellnessCounselor}
                        </div>
                      </div>
                    </div>
                  </MobileCardCarousel>
                </div>
              </section>

              {/* ====================================================================
                  SECTION E: CAMPUS INFRASTRUCTURE & SAFETY PARAMETERS
                  ==================================================================== */}
              <section id="section-e" className="md-section-block">
                <div className="md-section-head">
                  <span className="md-section-tag">Section E</span>
                  <h2 className="md-section-title">
                    Campus Infrastructure &amp; Safety Parameters
                  </h2>
                </div>

                <MobileCardCarousel className="md-bento-grid" label="Campus Infrastructure">
                  {mandatoryDisclosureData.infrastructureDetails.map((infra, idx) => {
                    const IconComp = infraIcons[idx % infraIcons.length];
                    return (
                      <div
                        key={idx}
                        className="md-bento-card"
                      >
                        <IconComp size={82} className="md-bento-watermark" aria-hidden="true" />
                        <div className="md-bento-icon">
                          <IconComp size={18} />
                        </div>
                        <div className="md-bento-metric">{infra.metric}</div>
                        <div className="md-bento-value">{infra.value}</div>
                        <div className="md-bento-hover-bar" aria-hidden="true" />
                      </div>
                    );
                  })}
                </MobileCardCarousel>
              </section>

              {/* Bottom Verification Portal Banner */}
              <div className="md-verify-banner">
                <div>
                  <span className="md-verify-eyebrow">THIRD-PARTY VERIFICATION</span>
                  <h3 className="md-verify-title">
                    Verify Records on the Official CBSE SARAS Portal
                  </h3>
                </div>
                <a
                  href="https://saras.cbse.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-coral"
                >
                  <span>Open CBSE SARAS Portal</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .md-page {
          background-color: #FAF9F6;
          position: relative;
        }

        /* ==========================================================================
           1. HERO BANNER
           ========================================================================== */
        .md-hero {
          position: relative;
          background: linear-gradient(145deg, #072613 0%, #0D3B1E 55%, #124826 100%);
          color: #FAF9F6;
          padding: clamp(6rem, 8.5vw, 7.5rem) 0 clamp(4.5rem, 6.5vw, 5.5rem);
          text-align: center;
          overflow: hidden;
        }
        .md-hero-texture {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(242, 202, 82, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(242, 202, 82, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }
        .md-hero-inner {
          position: relative;
          z-index: 2;
        }
        .md-hero-badge-wrap {
          margin-bottom: 1.15rem;
          display: inline-block;
        }
        .md-hero-title {
          font-size: clamp(2rem, 4.4vw, 3.35rem);
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.16;
          letter-spacing: -0.025em;
          margin-bottom: 0.95rem;
        }
        .md-hero-subtitle {
          color: #D5E1D7;
          font-size: clamp(0.95rem, 1.35vw, 1.12rem);
          line-height: 1.65;
          max-width: 740px;
          margin: 0 auto;
        }

        /* ==========================================================================
           2. OVERLAPPING 4 KEY METRICS STRIP
           ========================================================================== */
        .md-metrics-band {
          position: relative;
          z-index: 5;
          margin-top: -2.75rem;
          margin-bottom: 2.5rem;
        }
        .md-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-metric-card {
          background: #FFFFFF;
          border-radius: 16px;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 12px 28px rgba(13, 59, 30, 0.1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          position: relative;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .md-metric-card::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: #C6831B;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s ease;
        }
        .md-metric-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(13, 59, 30, 0.16);
        }
        .md-metric-card:hover::after {
          transform: scaleX(1);
        }
        .md-metric-head {
          background: #0D3B1E;
          padding: 0.72rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.55rem;
          border-bottom: 2px solid #C6831B;
        }
        .md-metric-icon {
          width: 26px;
          height: 26px;
          border-radius: 7px;
          background: #C6831B;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-metric-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #F7DB7A;
          line-height: 1.2;
        }
        .md-metric-body {
          padding: 1rem 1.1rem 1.15rem;
          background: #FFFFFF;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .md-metric-value {
          font-family: var(--font-heading);
          font-size: 1.18rem;
          font-weight: 800;
          color: #0D3B1E;
          line-height: 1.25;
          margin-bottom: 0.25rem;
        }
        .md-metric-note {
          font-size: 0.76rem;
          font-weight: 600;
          color: #C6831B;
        }

        /* ==========================================================================
           3. TWO-COLUMN DESKTOP PORTAL LAYOUT
           ========================================================================== */
        .md-portal-section {
          padding: 0.5rem 0 4.5rem;
        }
        .md-mobile-toc-wrap,
        .md-mobile-toc {
          display: none;
        }
        .md-layout-grid {
          display: grid;
          grid-template-columns: 260px minmax(0, 1fr);
          gap: 2.25rem;
          align-items: start;
        }
        .md-sidebar {
          position: sticky;
          top: 6.75rem;
        }
        .md-sidebar-card {
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 8px 24px rgba(13, 59, 30, 0.05);
          padding: 1.25rem;
        }
        .md-sidebar-header {
          padding-bottom: 0.9rem;
          margin-bottom: 0.85rem;
          border-bottom: 1px solid rgba(13, 59, 30, 0.08);
          display: flex;
          flex-direction: column;
        }
        .md-sidebar-eyebrow {
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #C6831B;
        }
        .md-sidebar-sub {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
        }
        .md-sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .md-sidebar-link {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.65rem 0.75rem;
          border-radius: 10px;
          border-left: 3px solid transparent;
          background: transparent;
          color: #273D2B;
          font-family: var(--font-heading);
          font-size: 0.84rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .md-sidebar-link:hover {
          background: rgba(13, 59, 30, 0.04);
          color: #0D3B1E;
        }
        .md-sidebar-link.is-active {
          background: rgba(198, 131, 27, 0.1);
          border-left-color: #C6831B;
          color: #0D3B1E;
          font-weight: 700;
        }
        .md-sidebar-code {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: rgba(13, 59, 30, 0.07);
          color: #0D3B1E;
          font-size: 0.72rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-sidebar-link.is-active .md-sidebar-code {
          background: #C6831B;
          color: #FFFFFF;
        }
        .md-sidebar-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .md-sidebar-link.is-active .md-sidebar-icon {
          color: #C6831B;
        }
        .md-sidebar-footer {
          margin-top: 1rem;
          padding-top: 0.9rem;
          border-top: 1px solid rgba(13, 59, 30, 0.08);
        }
        .md-sidebar-verify {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.85rem;
          border-radius: 10px;
          background: #0D3B1E;
          color: #FAF9F6;
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }
        .md-sidebar-verify:hover {
          background: #14532D;
        }

        /* ==========================================================================
           SECTION HEADERS & SCROLL MARGIN
           ========================================================================== */
        .md-content-stack {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          min-width: 0;
        }
        .md-section-block {
          scroll-margin-top: 7.5rem;
        }
        .md-section-head {
          margin-bottom: 1.25rem;
        }
        .md-section-tag {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #C6831B;
          background: rgba(198, 131, 27, 0.12);
          border: 1px solid rgba(198, 131, 27, 0.3);
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          margin-bottom: 0.55rem;
        }
        .md-section-title {
          font-size: clamp(1.35rem, 2.2vw, 1.75rem);
          font-weight: 800;
          color: #0D3B1E;
          margin: 0;
        }
        .md-section-desc {
          margin-top: 0.45rem;
          font-size: 0.94rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .md-subhead {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0D3B1E;
          margin: 1.75rem 0 1rem;
        }
        .md-section-block > .md-subhead:first-of-type {
          margin-top: 0.25rem;
        }

        /* ==========================================================================
           SECTION A: EDITORIAL BENTO INSTITUTIONAL CARDS
           ========================================================================== */
        .md-a-primary-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 0.85fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .md-a-primary-card {
          position: relative;
          background: #0D3B1E;
          border-radius: 16px;
          padding: 1.25rem 1.35rem;
          border: 1.5px solid rgba(198, 131, 27, 0.65);
          box-shadow: 0 12px 26px rgba(13, 59, 30, 0.16);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.35rem;
          overflow: hidden;
        }
        .md-a-watermark {
          position: absolute;
          right: -18px;
          bottom: -18px;
          width: 84px;
          height: 84px;
          border-radius: 50%;
          border: 1px solid rgba(242, 202, 82, 0.16);
          box-shadow: inset 0 0 0 10px rgba(198, 131, 27, 0.08);
          pointer-events: none;
        }
        .md-a-primary-label {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: #F7DB7A;
          position: relative;
          z-index: 1;
        }
        .md-a-primary-value {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.25;
          position: relative;
          z-index: 1;
        }
        .md-cell-copy-row {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .md-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.22rem 0.58rem;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid rgba(13, 59, 30, 0.18);
          color: #0D3B1E;
          font-size: 0.7rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .md-copy-btn:hover {
          border-color: #C6831B;
          color: #C6831B;
        }
        .md-copy-btn.is-copied {
          background: #C6831B;
          border-color: #C6831B;
          color: #FFFFFF;
        }
        .md-a-secondary-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.9rem;
        }
        .md-a-sec-card {
          background: #FAF9F6;
          border-radius: 14px;
          padding: 1.1rem 1.2rem;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-left: 4px solid #0D3B1E;
          box-shadow: 0 4px 14px rgba(13, 59, 30, 0.04);
          min-width: 0;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-a-sec-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(13, 59, 30, 0.08);
        }
        .md-a-sec-card.is-wide {
          grid-column: span 2;
        }
        .md-a-sec-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 0.45rem;
        }
        .md-a-sec-label {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
        }
        .md-a-sec-icon {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(13, 59, 30, 0.08);
          color: #0D3B1E;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-a-sec-val {
          font-size: 0.94rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.48;
          overflow-wrap: break-word;
        }
        .md-email-text {
          white-space: nowrap;
          text-decoration: none;
        }
        .md-email-text:hover {
          color: #C6831B;
        }

        /* ==========================================================================
           SECTION B: EMBOSSED OFFICIAL CERTIFICATE DOSSIERS
           ========================================================================== */
        .md-docs-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-doc-card {
          position: relative;
          background: #FFFFFF;
          border-radius: 16px;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 8px 22px rgba(13, 59, 30, 0.05);
          display: flex;
          align-items: stretch;
          overflow: hidden;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-doc-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(13, 59, 30, 0.1);
        }
        .md-doc-ribbon {
          width: 44px;
          background: linear-gradient(180deg, #C6831B 0%, #A8680B 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          letter-spacing: 0.04em;
        }
        .md-doc-watermark {
          position: absolute;
          right: -14px;
          bottom: -14px;
          color: #0D3B1E;
          opacity: 0.05;
          transform: rotate(-12deg);
          pointer-events: none;
        }
        .md-doc-body {
          position: relative;
          z-index: 1;
          padding: 1.15rem 1.2rem;
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .md-doc-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .md-doc-verify-tag {
          font-size: 0.66rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: #C6831B;
        }
        .md-doc-title {
          font-size: 0.98rem;
          font-weight: 800;
          color: #0D3B1E;
          line-height: 1.38;
          margin: 0;
        }
        .md-doc-divider {
          border-top: 1px dashed rgba(13, 59, 30, 0.16);
          margin: 0.1rem 0;
        }
        .md-doc-meta {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin: 0;
        }
        .md-doc-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          background: rgba(13, 59, 30, 0.07);
          border: 1px solid rgba(13, 59, 30, 0.18);
          color: #0D3B1E;
          font-size: 0.72rem;
          font-weight: 700;
        }
        .md-status-glow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #16A34A;
          box-shadow: 0 0 6px rgba(22, 163, 74, 0.75);
          flex-shrink: 0;
        }
        .md-inspection-notice {
          margin-top: 1.25rem;
          padding: 1.15rem 1.35rem;
          background: #FFFFFF;
          border: 1.5px solid #C6831B;
          border-radius: 16px;
          display: flex;
          align-items: flex-start;
          gap: 0.9rem;
        }
        .md-notice-icon {
          color: #C6831B;
          flex-shrink: 0;
          margin-top: 0.1rem;
        }
        .md-notice-text {
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.6;
        }

        /* ==========================================================================
           SECTION C: TIERED FEE MATRIX & OVERSIGHT BODIES
           ========================================================================== */
        .md-fee-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-fee-card {
          background: #FFFFFF;
          border-radius: 16px;
          border: 1px solid rgba(13, 59, 30, 0.12);
          border-top: 3px solid #C6831B;
          box-shadow: 0 8px 22px rgba(13, 59, 30, 0.06);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-fee-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(13, 59, 30, 0.1);
        }
        .md-fee-card-header {
          background: #0D3B1E;
          padding: 1rem 1.1rem;
          border-bottom: 3px solid #C6831B;
        }
        .md-fee-grade-badge {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #F7DB7A;
          background: rgba(242, 202, 82, 0.16);
          border: 1px solid rgba(242, 202, 82, 0.35);
          padding: 0.18rem 0.55rem;
          border-radius: 9999px;
          margin-bottom: 0.45rem;
        }
        .md-fee-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 0;
        }
        .md-fee-list {
          list-style: none;
          padding: 1.1rem;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }
        .md-fee-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.45rem;
          font-size: 0.83rem;
          color: var(--text-body);
          line-height: 1.4;
        }
        .md-fee-check {
          color: #C6831B;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .md-academic-strip {
          margin-top: 1.25rem;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-academic-item {
          background: #F6F4EC;
          border: 1px solid rgba(13, 59, 30, 0.08);
          border-radius: 14px;
          padding: 1rem 1.2rem;
        }
        .md-academic-label {
          display: block;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #C6831B;
          margin-bottom: 0.3rem;
        }
        .md-academic-item p {
          margin: 0;
          font-size: 0.86rem;
          color: #0D3B1E;
          line-height: 1.55;
        }
        .md-committees-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-committee-card {
          background: linear-gradient(135deg, #FAF9F6 0%, rgba(198, 131, 27, 0.08) 100%);
          border-radius: 16px;
          padding: 1.4rem;
          border: 1.5px solid rgba(13, 59, 30, 0.22);
          box-shadow: 0 8px 22px rgba(13, 59, 30, 0.06);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-committee-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(13, 59, 30, 0.1);
        }
        .md-committee-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .md-committee-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #0D3B1E;
          border: 2px solid #C6831B;
          color: #F2CA52;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-committee-head h4 {
          font-size: 1.02rem;
          font-weight: 800;
          color: #0D3B1E;
          margin: 0;
        }
        .md-committee-card p {
          margin: 0;
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.6;
        }

        /* ==========================================================================
           SECTION D: ASYMMETRIC FACULTY SPOTLIGHT
           ========================================================================== */
        .md-faculty-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.35fr);
          gap: 1.25rem;
          align-items: stretch;
        }
        .md-ratio-spotlight {
          background-color: #0D3B1E;
          background-image: radial-gradient(circle at 80% 20%, rgba(198, 131, 27, 0.24) 0%, transparent 55%);
          color: #FAF9F6;
          border-radius: 20px;
          padding: 1.85rem;
          border: 1.5px solid #C6831B;
          box-shadow: 0 16px 36px rgba(13, 59, 30, 0.22);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .md-ratio-eyebrow {
          font-family: var(--font-heading);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #F7DB7A;
          margin-bottom: 0.4rem;
        }
        .md-ratio-number {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 4vw, 3.35rem);
          font-weight: 800;
          color: #C6831B;
          line-height: 1.05;
        }
        .md-ratio-label {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 0.3rem 0 0.75rem;
        }
        .md-ratio-desc {
          font-size: 0.86rem;
          color: #D5E1D7;
          line-height: 1.55;
          margin: 0;
        }
        .md-faculty-cards {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .md-faculty-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 1.15rem 1.25rem;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-top: 3px solid #C6831B;
          box-shadow: 0 6px 18px rgba(13, 59, 30, 0.06);
          display: flex;
          align-items: center;
          gap: 0.95rem;
          flex: 1;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-faculty-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(13, 59, 30, 0.11);
        }
        .md-faculty-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(198, 131, 27, 0.12);
          color: #C6831B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-faculty-role {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 0.2rem;
        }
        .md-faculty-val {
          font-size: 0.96rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.4;
        }

        /* ==========================================================================
           SECTION E: BENTO INFRASTRUCTURE SPECIFICATION GRID
           ========================================================================== */
        .md-bento-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-bento-card {
          position: relative;
          background: linear-gradient(145deg, #0D3B1E 0%, #14532D 100%);
          border-radius: 16px;
          padding: 1.35rem;
          border: 1px solid #C6831B;
          color: #FFFFFF;
          box-shadow: 0 10px 24px rgba(13, 59, 30, 0.14);
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          overflow: hidden;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .md-bento-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 32px rgba(13, 59, 30, 0.22);
        }
        .md-bento-watermark {
          position: absolute;
          right: -14px;
          bottom: -14px;
          color: #F2CA52;
          opacity: 0.08;
          pointer-events: none;
        }
        .md-bento-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(242, 202, 82, 0.18);
          border: 1.5px solid #C6831B;
          color: #F2CA52;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.25rem;
          position: relative;
          z-index: 1;
        }
        .md-bento-metric {
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 800;
          color: #F7DB7A;
          position: relative;
          z-index: 1;
        }
        .md-bento-value {
          font-size: 0.86rem;
          color: #E6EFE8;
          line-height: 1.5;
          position: relative;
          z-index: 1;
        }
        .md-bento-hover-bar {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: #C6831B;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s ease;
        }
        .md-bento-card:hover .md-bento-hover-bar {
          transform: scaleX(1);
        }

        /* ==========================================================================
           BOTTOM VERIFICATION BANNER
           ========================================================================== */
        .md-verify-banner {
          background: #0D3B1E;
          border-radius: 20px;
          padding: 1.75rem 2rem;
          border-top: 4px solid #C6831B;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
          box-shadow: 0 14px 32px rgba(13, 59, 30, 0.16);
        }
        .md-verify-eyebrow {
          display: block;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #F7DB7A;
          margin-bottom: 0.25rem;
        }
        .md-verify-title {
          font-size: clamp(1.2rem, 2.2vw, 1.55rem);
          font-weight: 800;
          color: #FFFFFF;
          margin: 0;
        }

        /* ==========================================================================
           TABLET & MOBILE RESPONSIVENESS
           ========================================================================== */
        @media (max-width: 1180px) {
          .md-fee-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .md-a-primary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .md-a-primary-card:first-child {
            grid-column: span 2;
          }
        }

        @media (max-width: 1024px) {
          .md-hero {
            padding: 3.25rem 0 4.25rem;
          }
          .md-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .md-sidebar {
            display: none;
          }
          .md-layout-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
          }
          .md-mobile-toc-wrap {
            display: flex;
            flex-direction: column;
            margin-bottom: 1rem;
          }
          .md-mobile-toc-scroll-box {
            position: relative;
            width: 100%;
            min-width: 0;
          }
          .md-mobile-toc {
            display: flex;
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            gap: 0.55rem;
            padding: 0.25rem 2.25rem 0.45rem 0;
          }
          .md-mobile-toc::-webkit-scrollbar {
            display: none;
          }
          .md-mobile-toc-arrow {
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0.45rem;
            width: 2.25rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 0.15rem;
            background: linear-gradient(to left, #FAF9F6 55%, rgba(250, 249, 246, 0));
            color: #0D3B1E;
            border: none;
            cursor: pointer;
            z-index: 2;
          }
          .md-mobile-toc-caption {
            display: inline-flex;
            align-items: center;
            gap: 0.2rem;
            font-size: 0.72rem;
            font-weight: 600;
            color: var(--text-muted);
            align-self: flex-end;
          }
          .md-mobile-pill {
            flex: 0 0 auto;
            white-space: nowrap;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.55rem 0.95rem;
            border-radius: 9999px;
            background: #FFFFFF;
            border: 1px solid rgba(13, 59, 30, 0.16);
            color: #0D3B1E;
            font-family: var(--font-heading);
            font-size: 0.82rem;
            font-weight: 700;
            cursor: pointer;
          }
          .md-mobile-pill.is-active {
            background: #0D3B1E;
            border-color: #0D3B1E;
            color: #FFFFFF;
          }
          .md-faculty-layout {
            grid-template-columns: minmax(0, 1fr);
          }
          .md-bento-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .md-hero {
            padding: 2.5rem 0 3.75rem;
          }
          .md-hero-title {
            font-size: 1.8rem;
          }
          .md-metrics-band {
            margin-top: -2rem;
            margin-bottom: 1.75rem;
          }
          .md-metrics-grid {
            gap: 0.65rem;
          }
          .md-metric-head {
            padding: 0.6rem 0.75rem;
          }
          .md-metric-body {
            padding: 0.8rem 0.85rem;
          }
          .md-metric-value {
            font-size: 0.96rem;
          }
          .md-section-block {
            scroll-margin-top: 5.5rem;
          }
          .md-content-stack {
            gap: 2.25rem;
          }
          .md-a-primary-grid,
          .md-a-secondary-grid,
          .md-docs-grid,
          .md-fee-grid,
          .md-academic-strip,
          .md-committees-grid,
          .md-bento-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .md-a-primary-card:first-child,
          .md-a-sec-card.is-wide {
            grid-column: span 1;
          }
          .md-email-text {
            white-space: normal;
            overflow-wrap: anywhere;
          }
          .md-verify-banner {
            padding: 1.35rem;
            border-radius: 16px;
          }
          .md-verify-banner a {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default MandatoryDisclosure;
