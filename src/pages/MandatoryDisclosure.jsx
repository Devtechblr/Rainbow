import React, { useState, useRef } from 'react';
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
  Tv,
  FlaskConical,
  Cpu,
  Activity,
  Calendar,
  Mail,
  Phone,
  UserCheck,
  HeartHandshake,
  ChevronRight,
  ChevronLeft,
  ScrollText,
  Landmark,
  BookOpenCheck,
  Flame,
  FileBadge2,
  Droplets,
  Award
} from 'lucide-react';
import { mandatoryDisclosureData } from '../data/schoolData';
import MobileCardCarousel from '../components/MobileCardCarousel';

const sectionNavItems = [
  { id: 'general', code: 'A', title: 'Institution', icon: Building2 },
  { id: 'documents', code: 'B', title: 'Certificates', icon: FileCheck },
  { id: 'academics', code: 'C', title: 'Fees & Governance', icon: BookOpen },
  { id: 'faculty', code: 'D', title: 'Faculty', icon: Users },
  { id: 'infrastructure', code: 'E', title: 'Campus', icon: ShieldCheck }
];

const feeTiers = [
  {
    name: 'Pre-Primary',
    grades: 'Pre-Nursery – UKG',
    highlights: [
      'Montessori play-way learning kits',
      'Smart-board multimedia access',
      'Phonic & co-curricular activities'
    ]
  },
  {
    name: 'Primary',
    grades: 'Classes 1 – 5',
    highlights: [
      'CBSE foundational curriculum',
      'Computer lab & digital instruction',
      'Library hub, sports & creative arts'
    ]
  },
  {
    name: 'Middle School',
    grades: 'Classes 6 – 8',
    highlights: [
      'Integrated science lab practicals',
      'IT & coding workstations',
      'Olympiad & club mentorship'
    ]
  },
  {
    name: 'Secondary School',
    grades: 'Classes 9 – 10',
    highlights: [
      'AISSE CBSE board curriculum',
      'Advanced science lab practicals',
      'Mock assessments & mentoring'
    ]
  }
];

const campusGalleryItems = [
  {
    title: '4,000+ Sq. M Campus',
    desc: 'Lush green, secure campus in Konadasapura, Bengaluru.',
    icon: MapPin
  },
  {
    title: '100% Smart Classrooms',
    desc: 'Spacious, well-ventilated rooms with interactive touchscreens.',
    icon: Tv
  },
  {
    title: 'Composite Science Labs',
    desc: 'Dedicated Physics, Chemistry, and Biology laboratories.',
    icon: FlaskConical
  },
  {
    title: 'Computer & IT Lab',
    desc: 'Networked workstations with high-speed internet and coding tools.',
    icon: Cpu
  },
  {
    title: 'Library Hub',
    desc: 'CBSE texts, encyclopedias, reference books, and periodicals.',
    icon: BookOpen
  },
  {
    title: 'Sports & Athletics',
    desc: 'Dedicated grounds for Cricket, Football, Basketball, Track, and Yoga.',
    icon: Activity
  }
];

const certificateMeta = {
  'doc-1': {
    badge: 'Affiliation No: 831372',
    icon: BookOpen,
    authority: 'Central Board of Secondary Education (CBSE), New Delhi'
  },
  'doc-2': {
    badge: 'Reg No: 312/2019',
    icon: ScrollText,
    authority: 'Registrar of Societies & Trusts, Govt of Karnataka'
  },
  'doc-3': {
    badge: 'State Govt NOC',
    icon: Landmark,
    authority: 'Department of School Education, Govt of Karnataka'
  },
  'doc-4': {
    badge: 'RTE Recognition',
    icon: BookOpenCheck,
    authority: 'Department of Public Instruction, Karnataka'
  },
  'doc-5': {
    badge: 'NBC Safety Certified',
    icon: ShieldCheck,
    authority: 'Competent Certified Structural Engineering Authority'
  },
  'doc-6': {
    badge: 'Fire Safety NOC',
    icon: Flame,
    authority: 'Karnataka State Fire & Emergency Services'
  },
  'doc-7': {
    badge: 'DEO Certified',
    icon: FileBadge2,
    authority: 'District Education Officer (DEO) / School Management'
  },
  'doc-8': {
    badge: 'Water & Hygiene Certified',
    icon: Droplets,
    authority: 'Health & Public Engineering Authority'
  }
};

export const MandatoryDisclosure = () => {
  const [activeSection, setActiveSection] = useState('general');
  const [copiedKey, setCopiedKey] = useState(null);
  const mobileTocRef = useRef(null);
  const portalRef = useRef(null);

  const scrollTocRight = () => {
    if (mobileTocRef.current) {
      mobileTocRef.current.scrollBy({ left: 160, behavior: 'smooth' });
    }
  };

  const selectSection = (id) => {
    setActiveSection(id);
    if (portalRef.current) {
      const top = portalRef.current.getBoundingClientRect().top;
      if (top < 90) {
        portalRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const activeIndex = sectionNavItems.findIndex((item) => item.id === activeSection);
  const prevSection = activeIndex > 0 ? sectionNavItems[activeIndex - 1] : null;
  const nextSection =
    activeIndex >= 0 && activeIndex < sectionNavItems.length - 1
      ? sectionNavItems[activeIndex + 1]
      : null;

  const handleCopy = (key, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const CopyBtn = ({ copyId, value, label, dark = false }) => {
    const isCopied = copiedKey === copyId;
    return (
      <button
        type="button"
        onClick={() => handleCopy(copyId, value)}
        className={`md-copy-btn ${dark ? 'is-dark' : ''} ${isCopied ? 'is-copied' : ''}`}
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
          1. CLEAN, MINIMALIST HERO HEADER
          ========================================================================== */}
      <section className="md-hero">
        <div className="container md-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md-hero-badge-wrap"
          >
            <span className="md-hero-pill">
              <ShieldCheck size={14} color="#F3C669" />
              <span>CBSE SARAS APPENDIX-IX</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="editorial-hero-title"
            style={{ marginBottom: '0.75rem' }}
          >
            <span className="editorial-hero-lead">Mandatory Public</span>
            <span className="editorial-hero-accent">Disclosure</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md-hero-subtitle"
          >
            Official statutory records, government recognitions, and academic governance of Rainbow Innovative Academy.
          </motion.p>
        </div>
      </section>

      {/* ==========================================================================
          2. GALLERY-STYLE COMPLIANCE WORKSPACE (Left Index Rail + Single Active View)
          ========================================================================== */}
      <section ref={portalRef} className="md-portal-section">
        <div className="container md-workspace-container">
          {/* Mobile/Tablet Horizontal Scrollable Filter Pills (<= 1024px) */}
          <div className="md-mobile-toc-wrap">
            <div className="md-mobile-toc-scroll-box">
              <div
                ref={mobileTocRef}
                className="md-mobile-toc"
                role="tablist"
                aria-label="Disclosure Sections"
              >
                {sectionNavItems.map((item) => {
                  const isActive = activeSection === item.id;
                  const IconComp = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectSection(item.id)}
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
          </div>

          <div className="md-layout-grid">
            {/* Desktop Sticky Left Index Rail (>= 1025px) */}
            <aside className="md-sidebar" aria-label="Appendix-IX Sections">
              <div className="md-sidebar-card">
                <div className="md-sidebar-header">
                  <span className="md-sidebar-eyebrow">APPENDIX-IX INDEX</span>
                  <span className="md-sidebar-sub">5 Curated Sections</span>
                </div>

                <nav className="md-sidebar-nav" role="tablist" aria-orientation="vertical">
                  {sectionNavItems.map((item) => {
                    const isActive = activeSection === item.id;
                    const IconComp = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectSection(item.id)}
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

            {/* Right Curated Gallery Panel */}
            <div className="md-content-stack">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                {/* ================================================================
                    SECTION A: INSTITUTION OVERVIEW (1 Unified Profile Card)
                    ================================================================ */}
                {activeSection === 'general' && (
                  <section id="section-a" className="md-section-block">
                    <div className="md-section-head">
                      <span className="md-section-tag">Section A</span>
                      <h2 className="md-section-title">Institution Overview</h2>
                    </div>

                    <div className="md-profile-card">
                      {/* Deep Forest Green Header Strip */}
                      <div className="md-profile-banner">
                        <div className="md-profile-banner-main">
                          <span className="md-profile-banner-label">Name of the School</span>
                          <div className="md-profile-banner-name">Rainbow Innovative Academy</div>
                        </div>

                        <div className="md-profile-banner-codes">
                          <div className="md-profile-code-box">
                            <span className="md-profile-banner-label">CBSE Affiliation No.</span>
                            <div className="md-cell-copy-row">
                              <strong className="md-profile-code-val">831372</strong>
                              <CopyBtn copyId="aff" value="831372" label="Affiliation Number" dark />
                            </div>
                          </div>

                          <div className="md-profile-code-box">
                            <span className="md-profile-banner-label">School Code</span>
                            <div className="md-cell-copy-row">
                              <strong className="md-profile-code-val">46162</strong>
                              <CopyBtn copyId="code" value="46162" label="School Code" dark />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Spacious 2-Column Editorial Spec List */}
                      <div className="md-profile-specs">
                        <div className="md-spec-item is-wide">
                          <span className="md-spec-icon"><MapPin size={16} /></span>
                          <div>
                            <div className="md-spec-label">Complete Address</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[3].value}</div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><UserCheck size={16} /></span>
                          <div>
                            <div className="md-spec-label">Principal</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[4].value}</div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><Mail size={16} /></span>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div className="md-spec-label">Official Email</div>
                            <div className="md-cell-copy-row md-email-row">
                              <a
                                href={`mailto:${mandatoryDisclosureData.generalInfo[5].value}`}
                                className="md-spec-val md-email-text"
                              >
                                {mandatoryDisclosureData.generalInfo[5].value}
                              </a>
                              <CopyBtn
                                copyId="email"
                                value={mandatoryDisclosureData.generalInfo[5].value}
                                label="Official Email"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><Phone size={16} /></span>
                          <div>
                            <div className="md-spec-label">Admissions &amp; Desk Contact</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[6].value}</div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><Building2 size={16} /></span>
                          <div>
                            <div className="md-spec-label">Trust / Governing Body</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[7].value}</div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><ShieldCheck size={16} /></span>
                          <div>
                            <div className="md-spec-label">Affiliation Status</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[8].value}</div>
                          </div>
                        </div>

                        <div className="md-spec-item">
                          <span className="md-spec-icon"><Calendar size={16} /></span>
                          <div>
                            <div className="md-spec-label">Academic Session</div>
                            <div className="md-spec-val">{mandatoryDisclosureData.generalInfo[9].value}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* ================================================================
                    SECTION B: STATUTORY CERTIFICATES (2-Col Visual Gallery)
                    ================================================================ */}
                {activeSection === 'documents' && (
                  <section id="section-b" className="md-section-block">
                    <div className="md-section-head">
                      <span className="md-section-tag">Section B</span>
                      <h2 className="md-section-title">Statutory Certificates</h2>
                      <p className="md-section-desc">
                        Certified original physical records are maintained in the Principal&apos;s Office for inspection during office hours.
                      </p>
                    </div>

                    <MobileCardCarousel className="md-cert-grid" label="Statutory Certificates">
                      {mandatoryDisclosureData.documents.map((doc, idx) => {
                        const meta = certificateMeta[doc.id] || {
                          badge: 'Statutory Record',
                          icon: FileCheck,
                          authority: doc.authority
                        };
                        const CatIcon = meta.icon;
                        const codeNum = `0${idx + 1}`;
                        return (
                          <article key={doc.id} className="md-cert-card">
                            {/* Delicate Inner Certificate Frame & Corner Accents */}
                            <div className="md-cert-inner-frame" aria-hidden="true">
                              <span className="md-cert-corner is-tl" />
                              <span className="md-cert-corner is-tr" />
                              <span className="md-cert-corner is-bl" />
                              <span className="md-cert-corner is-br" />
                            </div>

                            {/* Low-Opacity Circular Guilloche / Laurel Watermark */}
                            <Award size={108} strokeWidth={1.25} className="md-cert-watermark" aria-hidden="true" />

                            {/* 2. Top Emblem & Status Bar */}
                            <div className="md-cert-top">
                              <div className="md-cert-top-left">
                                <span className="md-cert-num">{codeNum}</span>
                                <span className="md-cert-cat-icon" aria-hidden="true">
                                  <CatIcon size={16} strokeWidth={1.9} />
                                </span>
                              </div>
                              <span className="md-cert-verified">
                                <Award size={11} color="#B8860B" strokeWidth={2.3} aria-hidden="true" />
                                <span>VERIFIED</span>
                              </span>
                            </div>

                            {/* 3. Editorial Content Section */}
                            <div className="md-cert-content">
                              <h3 className="md-cert-title">{doc.title}</h3>
                              <p className="md-cert-authority">{meta.authority}</p>
                            </div>

                            {/* 4. Integrated Bottom Metadata Bar */}
                            <div className="md-cert-bottom">
                              <span className="md-cert-meta-pill">{meta.badge}</span>
                            </div>
                          </article>
                        );
                      })}
                    </MobileCardCarousel>
                  </section>
                )}

                {/* ================================================================
                    SECTION C: FEE GUIDELINES & GOVERNANCE
                    ================================================================ */}
                {activeSection === 'academics' && (
                  <section id="section-c" className="md-section-block">
                    <div className="md-section-head">
                      <span className="md-section-tag">Section C</span>
                      <h2 className="md-section-title">Fee Guidelines &amp; Governance</h2>
                    </div>

                    <MobileCardCarousel className="md-fee-grid" label="Fee Structure Guidelines">
                      {feeTiers.map((tier, idx) => (
                        <div key={idx} className="md-fee-card">
                          <div className="md-fee-card-head">
                            <span className="md-fee-grade-badge">{tier.grades}</span>
                            <h3 className="md-fee-name">{tier.name}</h3>
                          </div>
                          <div className="md-fee-card-body">
                            <ul className="md-fee-list">
                              {tier.highlights.map((bullet, bIdx) => (
                                <li key={bIdx}>
                                  <CheckCircle2 size={14} className="md-fee-check" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </MobileCardCarousel>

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

                    <div className="md-committees-grid">
                      <div className="md-committee-card">
                        <div className="md-committee-head">
                          <span className="md-committee-icon"><Users size={18} /></span>
                          <h4>School Management Committee (SMC)</h4>
                        </div>
                        <p>{mandatoryDisclosureData.academicsAndCommittees.smc}</p>
                      </div>

                      <div className="md-committee-card">
                        <div className="md-committee-head">
                          <span className="md-committee-icon"><GraduationCap size={18} /></span>
                          <h4>Parent-Teacher Association (PTA)</h4>
                        </div>
                        <p>{mandatoryDisclosureData.academicsAndCommittees.pta}</p>
                      </div>
                    </div>
                  </section>
                )}

                {/* ================================================================
                    SECTION D: FACULTY & STUDENT RATIO (Sleek 3-Card Gallery Row)
                    ================================================================ */}
                {activeSection === 'faculty' && (
                  <section id="section-d" className="md-section-block">
                    <div className="md-section-head">
                      <span className="md-section-tag">Section D</span>
                      <h2 className="md-section-title">Faculty &amp; Student Ratio</h2>
                    </div>

                    <MobileCardCarousel className="md-faculty-row" label="Faculty & Student Ratio">
                      <div className="md-ratio-card">
                        <span className="md-ratio-eyebrow">Teacher-Student Ratio</span>
                        <div className="md-ratio-number">
                          {mandatoryDisclosureData.staffDetails.teacherStudentRatio}
                        </div>
                        <p className="md-ratio-desc">
                          {mandatoryDisclosureData.staffDetails.facultyCadre}
                        </p>
                      </div>

                      <div className="md-support-card">
                        <div className="md-support-icon"><HeartHandshake size={20} /></div>
                        <h3 className="md-support-title">Inclusive Special Educator</h3>
                        <p className="md-support-desc">
                          {mandatoryDisclosureData.staffDetails.specialEducator}
                        </p>
                      </div>

                      <div className="md-support-card">
                        <div className="md-support-icon"><ShieldCheck size={20} /></div>
                        <h3 className="md-support-title">Student Wellness &amp; Counselor</h3>
                        <p className="md-support-desc">
                          {mandatoryDisclosureData.staffDetails.wellnessCounselor}
                        </p>
                      </div>
                    </MobileCardCarousel>
                  </section>
                )}

                {/* ================================================================
                    SECTION E: CAMPUS INFRASTRUCTURE (3x2 Visual Gallery Grid)
                    ================================================================ */}
                {activeSection === 'infrastructure' && (
                  <section id="section-e" className="md-section-block">
                    <div className="md-section-head">
                      <span className="md-section-tag">Section E</span>
                      <h2 className="md-section-title">Campus Infrastructure</h2>
                    </div>

                    <MobileCardCarousel className="md-campus-grid" label="Campus Infrastructure">
                      {campusGalleryItems.map((item, idx) => {
                        const IconComp = item.icon;
                        return (
                          <div key={idx} className="md-campus-card">
                            <IconComp size={84} className="md-campus-watermark" aria-hidden="true" />
                            <div className="md-campus-icon">
                              <IconComp size={20} />
                            </div>
                            <h3 className="md-campus-title">{item.title}</h3>
                            <p className="md-campus-desc">{item.desc}</p>
                          </div>
                        );
                      })}
                    </MobileCardCarousel>

                    <div className="md-safety-footnote">
                      <ShieldCheck size={17} color="#C8962E" style={{ flexShrink: 0 }} />
                      <span>
                        <strong>Safety &amp; Utilities:</strong> GPS-monitored school buses with CCTV &amp; female attendants · 24/7 campus CCTV &amp; certified fire hydrants · Multi-stage RO drinking water &amp; hygienic sanitation blocks.
                      </span>
                    </div>
                  </section>
                )}
              </motion.div>

              {/* Bottom Previous / Next Section Stepper */}
              <div className="md-section-stepper" aria-label="Section Stepper">
                <div>
                  {prevSection && (
                    <button
                      type="button"
                      onClick={() => selectSection(prevSection.id)}
                      className="md-stepper-btn is-prev"
                    >
                      <ChevronLeft size={16} />
                      <span>
                        Previous: {prevSection.code}. {prevSection.title}
                      </span>
                    </button>
                  )}
                </div>

                <div>
                  {nextSection && (
                    <button
                      type="button"
                      onClick={() => selectSection(nextSection.id)}
                      className="md-stepper-btn is-next"
                    >
                      <span>
                        Next: {nextSection.code}. {nextSection.title}
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .md-page {
          background-color: #FAF9F6;
          position: relative;
          overflow-x: hidden;
        }

        /* 1. Clean Minimalist Hero */
        .md-hero {
          background: linear-gradient(145deg, #072613 0%, #0D3B1E 100%);
          color: #FAF9F6;
          padding: clamp(5rem, 6vw, 5.75rem) 0 clamp(2rem, 3.2vw, 2.6rem);
          text-align: center;
          border-bottom: 2px solid rgba(212, 175, 55, 0.45);
        }
        .md-hero-inner {
          max-width: 780px;
          margin: 0 auto;
        }
        .md-hero-badge-wrap {
          margin-bottom: 0.9rem;
        }
        .md-hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.95rem;
          border-radius: 9999px;
          background: rgba(212, 175, 55, 0.18);
          border: 1px solid rgba(243, 198, 105, 0.45);
          color: #F3C669;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .md-hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 4vw, 3.15rem);
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.15;
          margin: 0 0 0.75rem;
        }
        .md-hero-subtitle {
          color: #D5E1D7;
          font-size: clamp(0.95rem, 1.2vw, 1.05rem);
          line-height: 1.65;
          margin: 0;
        }

        /* 2. Gallery Workspace */
        .md-portal-section {
          padding: clamp(1.75rem, 3vw, 2.5rem) 0 clamp(2.5rem, 4vw, 3.25rem);
          scroll-margin-top: 7rem;
        }
        .md-workspace-container {
          max-width: 1180px;
        }
        .md-layout-grid {
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          gap: 2.25rem;
          align-items: start;
        }

        /* Left Sidebar Rail */
        .md-sidebar {
          position: sticky;
          top: 6.75rem;
        }
        .md-sidebar-card {
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 8px 24px rgba(13, 59, 30, 0.05);
          padding: 1.25rem;
        }
        .md-sidebar-header {
          padding-bottom: 0.85rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px solid rgba(13, 59, 30, 0.08);
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .md-sidebar-eyebrow {
          font-family: var(--font-heading);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #C8962E;
        }
        .md-sidebar-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-weight: 600;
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
          background: #FAF9F6;
          border-left-color: #C8962E;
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
          background: #C8962E;
          color: #FFFFFF;
        }
        .md-sidebar-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .md-sidebar-link.is-active .md-sidebar-icon {
          color: #C8962E;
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

        /* Mobile TOC */
        .md-mobile-toc-wrap {
          display: none;
          margin-bottom: 1.5rem;
        }
        .md-mobile-toc-scroll-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .md-mobile-toc {
          display: flex;
          gap: 0.55rem;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 0.25rem 0;
          flex: 1;
        }
        .md-mobile-toc::-webkit-scrollbar {
          display: none;
        }
        .md-mobile-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 0.95rem;
          border-radius: 9999px;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.16);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.8rem;
          font-weight: 700;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
        }
        .md-mobile-pill.is-active {
          background: #0D3B1E;
          border-color: #0D3B1E;
          color: #FFFFFF;
        }
        .md-mobile-toc-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.16);
          color: #0D3B1E;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          cursor: pointer;
        }

        /* Content Stack & Section Headers */
        .md-content-stack {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          min-width: 0;
        }
        .md-section-head {
          margin-bottom: 1.5rem;
        }
        .md-section-tag {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #C8962E;
          margin-bottom: 0.35rem;
        }
        .md-section-title {
          font-size: clamp(1.45rem, 2.5vw, 1.9rem);
          font-weight: 800;
          color: #0D3B1E;
          margin: 0;
          line-height: 1.25;
        }
        .md-section-desc {
          font-size: 0.94rem;
          color: var(--text-muted);
          margin: 0.45rem 0 0;
          line-height: 1.6;
        }

        /* Copy Button */
        .md-cell-copy-row {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
        }
        .md-copy-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.25rem 0.55rem;
          border-radius: 6px;
          background: rgba(13, 59, 30, 0.06);
          border: 1px solid rgba(13, 59, 30, 0.14);
          color: #0D3B1E;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .md-copy-btn.is-dark {
          background: rgba(255, 255, 255, 0.14);
          border-color: rgba(243, 198, 105, 0.42);
          color: #F3C669;
        }
        .md-copy-btn.is-copied {
          background: #C8962E;
          border-color: #C8962E;
          color: #FFFFFF;
        }

        /* Section A: Unified Institutional Profile Card */
        .md-profile-card {
          background: #FFFFFF;
          border-radius: 22px;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 14px 36px rgba(13, 59, 30, 0.08);
          overflow: hidden;
        }
        .md-profile-banner {
          background: radial-gradient(circle at top right, rgba(212, 175, 55, 0.22), transparent 60%), #0D3B1E;
          color: #FFFFFF;
          padding: clamp(1.5rem, 3vw, 2.25rem);
          border-top: 4px solid #C8962E;
          border-bottom: 2px solid rgba(212, 175, 55, 0.45);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
        }
        .md-profile-banner-label {
          display: block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #F3C669;
          margin-bottom: 0.25rem;
        }
        .md-profile-banner-name {
          font-family: var(--font-heading);
          font-size: clamp(1.3rem, 2.3vw, 1.65rem);
          font-weight: 800;
          color: #FFFFFF;
        }
        .md-profile-banner-codes {
          display: flex;
          gap: 0.85rem;
          flex-wrap: wrap;
        }
        .md-profile-code-box {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 12px;
          padding: 0.6rem 0.9rem;
        }
        .md-profile-code-val {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: #FFFFFF;
        }
        .md-profile-specs {
          padding: 1.65rem;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .md-spec-item {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          background: #FAF9F6;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-radius: 14px;
          padding: 0.95rem 1.1rem;
          transition: background-color 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .md-spec-item:hover {
          background: #FFFFFF;
          box-shadow: 0 8px 20px rgba(13, 59, 30, 0.08);
          border-color: rgba(212, 175, 55, 0.35);
        }
        .md-spec-item.is-wide {
          grid-column: span 2;
        }
        .md-spec-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #0D3B1E;
          border: 1.5px solid #C8962E;
          color: #F3C669;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .md-spec-label {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 0.2rem;
        }
        .md-spec-val {
          font-size: 0.94rem;
          font-weight: 600;
          color: #0D3B1E;
          line-height: 1.45;
        }
        .md-email-text {
          overflow-wrap: anywhere;
          text-decoration: none;
        }

        /* Section B: 2-Column Finely Detailed Certificate Dossiers */
        .md-cert-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .md-cert-card {
          position: relative;
          overflow: hidden;
          background: #FFFFFF;
          border-radius: 16px;
          padding: 1.35rem 1.45rem;
          min-height: 172px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-left: 3.5px solid #D4AF37;
          box-shadow: 0 2px 10px rgba(13, 59, 30, 0.04);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .md-cert-card:hover {
          transform: translateY(-3px);
          border-color: rgba(212, 175, 55, 0.8);
          border-left-color: #D4AF37;
          box-shadow: 0 12px 26px rgba(13, 59, 30, 0.09);
        }
        .md-cert-inner-frame {
          position: absolute;
          inset: 8px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          border-radius: 11px;
          pointer-events: none;
          z-index: 0;
        }
        .md-cert-corner {
          position: absolute;
          width: 9px;
          height: 9px;
          border-color: rgba(212, 175, 55, 0.72);
          border-style: solid;
          border-width: 0;
        }
        .md-cert-corner.is-tl {
          top: -1px;
          left: -1px;
          border-top-width: 1.5px;
          border-left-width: 1.5px;
          border-top-left-radius: 6px;
        }
        .md-cert-corner.is-tr {
          top: -1px;
          right: -1px;
          border-top-width: 1.5px;
          border-right-width: 1.5px;
          border-top-right-radius: 6px;
        }
        .md-cert-corner.is-bl {
          bottom: -1px;
          left: -1px;
          border-bottom-width: 1.5px;
          border-left-width: 1.5px;
          border-bottom-left-radius: 6px;
        }
        .md-cert-corner.is-br {
          bottom: -1px;
          right: -1px;
          border-bottom-width: 1.5px;
          border-right-width: 1.5px;
          border-bottom-right-radius: 6px;
        }
        .md-cert-watermark {
          position: absolute;
          right: -8px;
          bottom: 18px;
          color: #B8860B;
          opacity: 0.04;
          transform: rotate(-12deg);
          pointer-events: none;
          z-index: 0;
        }
        .md-cert-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          position: relative;
          z-index: 1;
        }
        .md-cert-top-left {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
        }
        .md-cert-num {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #0D3B1E;
          color: #F3C669;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(13, 59, 30, 0.2);
          flex-shrink: 0;
        }
        .md-cert-cat-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: #FAF9F6;
          border: 1px solid rgba(212, 175, 55, 0.35);
          color: #B8860B;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .md-cert-verified {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.25rem 0.625rem;
          border-radius: 9999px;
          background: rgba(13, 59, 30, 0.05);
          border: 1px solid rgba(212, 175, 55, 0.38);
          color: #0D3B1E;
          font-family: var(--font-heading);
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }
        .md-cert-content {
          margin: 0.875rem 0 1rem;
          position: relative;
          z-index: 1;
        }
        .md-cert-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 0.98rem;
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.38;
          letter-spacing: -0.01em;
          margin: 0;
        }
        .md-cert-authority {
          font-size: 0.76rem;
          color: rgba(13, 59, 30, 0.7);
          margin: 0.38rem 0 0;
          line-height: 1.45;
        }
        .md-cert-bottom {
          margin-top: auto;
          padding-top: 0.85rem;
          border-top: 1px solid rgba(13, 59, 30, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.65rem;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .md-cert-meta-pill {
          background: #FAF9F6;
          border: 1px solid rgba(13, 59, 30, 0.09);
          color: rgba(13, 59, 30, 0.68);
          font-family: var(--font-heading);
          font-size: 0.64rem;
          font-weight: 600;
          padding: 0.28rem 0.65rem;
          border-radius: 6px;
        }

        /* Section C: Two-Tone Tiered Fee Cards & Governance */
        .md-fee-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.35rem;
          margin-bottom: 1.5rem;
        }
        .md-fee-card {
          background: #FAF9F6;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(13, 59, 30, 0.12);
          box-shadow: 0 6px 18px rgba(13, 59, 30, 0.05);
          display: flex;
          flex-direction: column;
        }
        .md-fee-card-head {
          background: #0D3B1E;
          padding: 1.15rem 1.35rem;
          border-bottom: 2px solid #C8962E;
        }
        .md-fee-grade-badge {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #F3C669;
          background: rgba(212, 175, 55, 0.24);
          border: 1px solid rgba(243, 198, 105, 0.35);
          padding: 0.22rem 0.65rem;
          border-radius: 9999px;
          margin-bottom: 0.5rem;
        }
        .md-fee-name {
          font-size: 1.15rem;
          font-weight: 800;
          color: #FFFFFF;
          margin: 0;
        }
        .md-fee-card-body {
          padding: 1.25rem 1.35rem;
          flex: 1;
        }
        .md-fee-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin: 0;
          padding: 0;
        }
        .md-fee-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.55rem;
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.45;
        }
        .md-fee-check {
          color: #C8962E;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .md-academic-strip {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 1.25rem 1.5rem;
          border: 1px solid rgba(13, 59, 30, 0.12);
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .md-academic-label {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #C8962E;
          margin-bottom: 0.3rem;
        }
        .md-academic-item p {
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.55;
          margin: 0;
        }
        .md-committees-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.35rem;
        }
        .md-committee-card {
          background: linear-gradient(90deg, #FAF9F6 0%, #FFFFFF 100%);
          border-radius: 18px;
          padding: 1.45rem;
          border: 1px solid rgba(13, 59, 30, 0.15);
          box-shadow: 0 4px 14px rgba(13, 59, 30, 0.05);
        }
        .md-committee-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.65rem;
        }
        .md-committee-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #0D3B1E;
          border: 1.5px solid #C8962E;
          color: #F3C669;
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
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
        }

        /* Section D: High-Contrast Spotlight Grid */
        .md-faculty-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
        }
        .md-ratio-card {
          background: radial-gradient(circle at top right, rgba(243, 198, 105, 0.2), transparent 58%), #0D3B1E;
          color: #FFFFFF;
          border-radius: 20px;
          padding: 1.75rem;
          border: 1px solid rgba(212, 175, 55, 0.55);
          box-shadow: 0 14px 32px rgba(13, 59, 30, 0.18);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .md-ratio-eyebrow {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F3C669;
          margin-bottom: 0.35rem;
        }
        .md-ratio-number {
          font-family: var(--font-heading);
          font-size: 2.85rem;
          font-weight: 800;
          color: #F3C669;
          line-height: 1.05;
          margin-bottom: 0.65rem;
        }
        .md-ratio-desc {
          font-size: 0.86rem;
          color: #D5E1D7;
          line-height: 1.55;
          margin: 0;
        }
        .md-support-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 1.65rem;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-top: 3px solid #C8962E;
          box-shadow: 0 8px 22px rgba(13, 59, 30, 0.07);
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .md-support-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(13, 59, 30, 0.12);
        }
        .md-support-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #0D3B1E;
          border: 1.5px solid #C8962E;
          color: #F3C669;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .md-support-title {
          font-size: 1.06rem;
          font-weight: 800;
          color: #0D3B1E;
          margin: 0;
        }
        .md-support-desc {
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
        }

        /* Section E: Architectural Spec Gallery */
        .md-campus-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
          margin-bottom: 1.35rem;
        }
        .md-campus-card {
          position: relative;
          overflow: hidden;
          background: #FFFFFF;
          border-radius: 18px;
          padding: 1.55rem;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 6px 18px rgba(13, 59, 30, 0.05);
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .md-campus-card::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 4px;
          background: #C8962E;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.28s ease;
        }
        .md-campus-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 28px rgba(13, 59, 30, 0.1);
        }
        .md-campus-card:hover::after {
          transform: scaleX(1);
        }
        .md-campus-watermark {
          position: absolute;
          right: -12px;
          bottom: -12px;
          color: #0D3B1E;
          opacity: 0.045;
          pointer-events: none;
        }
        .md-campus-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: #0D3B1E;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #F3C669;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.2rem;
          position: relative;
          z-index: 1;
        }
        .md-campus-title {
          font-size: 1.04rem;
          font-weight: 800;
          color: #0D3B1E;
          margin: 0;
          position: relative;
          z-index: 1;
        }
        .md-campus-desc {
          font-size: 0.86rem;
          color: var(--text-body);
          line-height: 1.55;
          margin: 0;
          position: relative;
          z-index: 1;
        }
        .md-safety-footnote {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          background: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-radius: 14px;
          padding: 0.95rem 1.25rem;
          font-size: 0.86rem;
          color: var(--text-body);
          line-height: 1.55;
        }

        /* Bottom Section Stepper */
        .md-section-stepper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(13, 59, 30, 0.1);
        }
        .md-stepper-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.65rem 1.15rem;
          border-radius: 9999px;
          font-family: var(--font-heading);
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .md-stepper-btn.is-prev {
          background: #FFFFFF;
          color: #0D3B1E;
          border: 1px solid rgba(13, 59, 30, 0.2);
        }
        .md-stepper-btn.is-prev:hover {
          border-color: #C8962E;
          background: #FAF9F6;
        }
        .md-stepper-btn.is-next {
          background: #0D3B1E;
          color: #FFFFFF;
          border: 1px solid #0D3B1E;
        }
        .md-stepper-btn.is-next:hover {
          background: #14532D;
          border-color: #C8962E;
        }

        @media (max-width: 1024px) {
          .md-layout-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .md-sidebar {
            display: none;
          }
          .md-mobile-toc-wrap {
            display: block;
          }
          .md-faculty-row,
          .md-campus-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 767px) {
          .md-hero {
            padding: 3rem 0 2.25rem;
          }
          .md-profile-banner,
          .md-profile-specs {
            padding: 1.25rem;
          }
          .md-profile-specs,
          .md-academic-strip,
          .md-committees-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .md-spec-item.is-wide {
            grid-column: span 1;
          }
          .md-section-stepper {
            flex-direction: column;
            align-items: stretch;
          }
          .md-stepper-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default MandatoryDisclosure;
