import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import SubpageHero from '../components/SubpageHero';

export const GirlsPUCollege = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [dispatchReady, setDispatchReady] = useState(false);

  const scrollToEnquiry = () => {
    const el = document.getElementById('pu-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.studentName.trim()) errs.studentName = 'Student name is required';
    if (!formData.parentName.trim()) errs.parentName = 'Parent or Guardian name is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter your enquiry message';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setDispatchReady(true);
  };

  const getWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `*Rainbow Innovative Academy – Girls PU College Enquiry*\n` +
      `*Student Name:* ${formData.studentName}\n` +
      `*Parent / Guardian:* ${formData.parentName}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Email:* ${formData.email}\n` +
      `*Message:* ${formData.message}`
    );
    return `https://wa.me/917090796666?text=${text}`;
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(`Girls PU College Enquiry – ${formData.studentName}`);
    const body = encodeURIComponent(
      `Dear Admissions Team,\n\n` +
      `I would like to enquire about the Girls PU College at Rainbow Innovative Academy:\n\n` +
      `Student Name: ${formData.studentName}\n` +
      `Parent / Guardian Name: ${formData.parentName}\n` +
      `Phone Number: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Message: ${formData.message}\n`
    );
    return `mailto:${schoolInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pu-minimal-page">
      {/* Atmospheric Editorial Sub-Page Hero */}
      <SubpageHero
        pageLabel="Girls PU College"
        eyebrow="Rainbow Innovative Academy"
        titleLead="Girls PU"
        titleAccent="College"
        subtitle="Dedicated Pre-University education exclusively for girls—fostering academic focus, confidence, and mentored preparation for higher studies."
        quickFacts={[
          "Dedicated Women's Campus",
          'Science & Commerce',
          'Mentorship Focus'
        ]}
      />

      {/* Clean, Spacious Editorial Presentation */}
      <section className="pu-minimal-content">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="pu-minimal-card"
          >
            <div className="pu-minimal-text">
              <div className="pu-minimal-accent" aria-hidden="true" />
              <h2 className="pu-minimal-statement">
                We offer Pre-University (PU) education exclusively for girls.
              </h2>
              <p className="pu-minimal-subtext">
                A dedicated Pre-University learning environment at Rainbow Innovative Academy,
                focused on academic growth, confidence, and personal development for young women.
              </p>
              <button type="button" onClick={scrollToEnquiry} className="pu-minimal-cta">
                <span>Enquire Now</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="pu-minimal-media">
              <img
                src="/images/school/highschool-study-group.webp"
                alt="Students learning together at Girls PU College"
                loading="lazy"
                className="pu-minimal-img"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Letterhead Girls PU Enquiry Form Section */}
      <section id="pu-enquiry" className="pu-enquiry-section">
        <div className="container">
          <div className="ria-lh-outer">
            <span className="ria-lh-corner is-tl" aria-hidden="true" />
            <span className="ria-lh-corner is-tr" aria-hidden="true" />
            <span className="ria-lh-corner is-bl" aria-hidden="true" />
            <span className="ria-lh-corner is-br" aria-hidden="true" />

            <div className="ria-lh-grid">
              {/* Left: Verified College Contact Details */}
              <div className="ria-lh-sheet">
                <div className="ria-lh-sheet-inner" aria-hidden="true" />
                <img
                  src="/images/school/ria-official-crest.png"
                  alt=""
                  aria-hidden="true"
                  className="ria-lh-watermark is-top-right"
                />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span className="ria-lh-badge">
                    <span aria-hidden="true">✦</span>
                    <span>PU Admissions Desk</span>
                    <span aria-hidden="true">✦</span>
                  </span>
                  <h2 className="ria-lh-desk-title">Enquire About Girls PU College</h2>
                  <p className="pu-enquiry-copy" style={{ marginTop: '0.65rem' }}>
                    Submit your details below to connect with our admissions desk regarding Girls PU College.
                  </p>

                  <div className="ria-lh-coord-list">
                    <div className="ria-lh-coord-card">
                      <span className="ria-lh-coord-icon" aria-hidden="true">
                        <MapPin size={15} />
                      </span>
                      <div>
                        <div className="ria-lh-coord-label">Campus Address</div>
                        <p className="ria-lh-coord-val">{schoolInfo.contact.address}</p>
                      </div>
                    </div>

                    <div className="ria-lh-coord-card">
                      <span className="ria-lh-coord-icon" aria-hidden="true">
                        <Phone size={15} />
                      </span>
                      <div>
                        <div className="ria-lh-coord-label">Admissions Line</div>
                        <p className="ria-lh-coord-val">
                          <a href={`tel:${schoolInfo.contact.phones[0].replace(/\s+/g, '')}`}>
                            <strong>{schoolInfo.contact.phones[0]}</strong>
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="ria-lh-coord-card">
                      <span className="ria-lh-coord-icon" aria-hidden="true">
                        <Mail size={15} />
                      </span>
                      <div>
                        <div className="ria-lh-coord-label">Email</div>
                        <p className="ria-lh-coord-val">
                          <a href={`mailto:${schoolInfo.contact.email}`}>
                            {schoolInfo.contact.email}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="ria-lh-coord-card">
                      <span className="ria-lh-coord-icon" aria-hidden="true">
                        <Clock size={15} />
                      </span>
                      <div>
                        <div className="ria-lh-coord-label">Office Hours</div>
                        <p className="ria-lh-coord-val">{schoolInfo.contact.officeHours}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Validated Enquiry Letterhead Sheet */}
              <div className="ria-lh-sheet">
                <div className="ria-lh-sheet-inner" aria-hidden="true" />
                <img
                  src="/images/school/ria-official-crest.png"
                  alt=""
                  aria-hidden="true"
                  className="ria-lh-watermark is-center"
                />

                <div className="ria-lh-form-head">
                  <div className="ria-lh-seal-row">
                    <img
                      src="/images/school/ria-official-crest.png"
                      alt=""
                      aria-hidden="true"
                      className="ria-lh-seal-img"
                    />
                    <span className="ria-lh-seal-name">Rainbow Innovative Academy</span>
                  </div>
                  <h3 className="ria-lh-form-title">Girls PU College Enquiry Form</h3>
                  <div className="ria-lh-form-sub">Dedicated Pre-University Admissions Desk</div>
                </div>

                {!dispatchReady ? (
                  <form onSubmit={handleSubmit} noValidate className="pu-form-fields" style={{ position: 'relative', zIndex: 1 }}>
                  <div className="pu-form-row-2">
                    <div>
                      <label className="ria-label" htmlFor="pu-studentName">
                        Student Name <span style={{ color: 'var(--coral-vibrant)' }}>*</span>
                      </label>
                      <input
                        id="pu-studentName"
                        name="studentName"
                        type="text"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Student full name"
                        className="ria-input"
                      />
                      {errors.studentName && <div className="pu-error">{errors.studentName}</div>}
                    </div>

                    <div>
                      <label className="ria-label" htmlFor="pu-parentName">
                        Parent / Guardian Name <span style={{ color: 'var(--coral-vibrant)' }}>*</span>
                      </label>
                      <input
                        id="pu-parentName"
                        name="parentName"
                        type="text"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="Parent / Guardian name"
                        className="ria-input"
                      />
                      {errors.parentName && <div className="pu-error">{errors.parentName}</div>}
                    </div>
                  </div>

                  <div className="pu-form-row-2">
                    <div>
                      <label className="ria-label" htmlFor="pu-phone">
                        Phone Number <span style={{ color: 'var(--coral-vibrant)' }}>*</span>
                      </label>
                      <input
                        id="pu-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="ria-input"
                      />
                      {errors.phone && <div className="pu-error">{errors.phone}</div>}
                    </div>

                    <div>
                      <label className="ria-label" htmlFor="pu-email">
                        Email <span style={{ color: 'var(--coral-vibrant)' }}>*</span>
                      </label>
                      <input
                        id="pu-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="parent@example.com"
                        className="ria-input"
                      />
                      {errors.email && <div className="pu-error">{errors.email}</div>}
                    </div>
                  </div>

                  <div>
                    <label className="ria-label" htmlFor="pu-message">
                      Message <span style={{ color: 'var(--coral-vibrant)' }}>*</span>
                    </label>
                    <textarea
                      id="pu-message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your enquiry regarding Girls PU College..."
                      className="ria-input"
                    />
                    {errors.message && <div className="pu-error">{errors.message}</div>}
                  </div>

                  <button type="submit" className="btn-coral" style={{ width: '100%', justifyContent: 'center', padding: '0.9rem 1.5rem' }}>
                    <Send size={17} />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              ) : (
                <div className="pu-dispatch-box">
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0D3B1E', margin: '0 0 0.5rem' }}>
                    Enquiry Ready to Send
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    Your enquiry for <strong>{formData.studentName}</strong> is validated. Send it directly to our admissions desk via WhatsApp or Email:
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-coral"
                      style={{ width: '100%', justifyContent: 'center', padding: '0.85rem 1.4rem' }}
                    >
                      <MessageCircle size={18} />
                      <span>Send via WhatsApp ({schoolInfo.contact.phones[0]})</span>
                    </a>
                    <a
                      href={getMailtoUrl()}
                      className="btn-plum"
                      style={{ width: '100%', justifyContent: 'center', padding: '0.85rem 1.4rem' }}
                    >
                      <Mail size={18} />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setDispatchReady(false)}
                      style={{
                        marginTop: '0.25rem',
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        color: 'var(--text-muted)',
                        textDecoration: 'underline',
                        cursor: 'pointer'
                      }}
                    >
                      Edit Enquiry Details
                    </button>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .pu-minimal-page {
          background-color: #FAF9F6;
          overflow-x: hidden;
        }
        .pu-minimal-header {
          background: linear-gradient(145deg, #06220B 0%, #0D3B1E 100%);
          color: #FAF9F6;
          padding: 7.5rem 0 3.25rem;
          text-align: center;
          border-bottom: 2px solid rgba(212, 175, 55, 0.45);
        }
        .pu-minimal-header-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.9rem;
        }
        .pu-minimal-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.36rem 0.95rem;
          border-radius: 9999px;
          background: rgba(212, 175, 55, 0.18);
          border: 1px solid rgba(243, 198, 105, 0.42);
          color: #F3C669;
          font-family: var(--font-heading);
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .pu-minimal-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.15rem, 4.5vw, 3.5rem);
          font-weight: 700;
          color: #FFFFFF;
          margin: 0;
          line-height: 1.15;
        }

        .pu-minimal-content {
          padding: clamp(2.5rem, 5vw, 4rem) 0 2rem;
        }
        .pu-minimal-card {
          background-color: #FFFFFF;
          border-radius: 24px;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 14px 36px rgba(13, 59, 30, 0.06);
          padding: clamp(1.5rem, 4vw, 3rem);
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: clamp(1.75rem, 4vw, 3.25rem);
          align-items: center;
        }
        .pu-minimal-accent {
          width: 48px;
          height: 4px;
          border-radius: 9999px;
          background-color: #C8962E;
          margin-bottom: 1.25rem;
        }
        .pu-minimal-statement {
          font-family: var(--font-heading);
          font-size: clamp(1.45rem, 2.6vw, 2.05rem);
          font-weight: 700;
          color: #0D3B1E;
          line-height: 1.32;
          margin: 0 0 1rem;
          letter-spacing: -0.015em;
        }
        .pu-minimal-subtext {
          font-size: clamp(0.96rem, 1.2vw, 1.05rem);
          color: var(--text-body);
          line-height: 1.75;
          margin: 0 0 1.5rem;
        }
        .pu-minimal-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.82rem 1.65rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-size: 0.94rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .pu-minimal-cta:hover {
          background: linear-gradient(90deg, #9E7207 0%, #C8962E 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(212, 175, 55, 0.45);
        }
        .pu-minimal-media {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(13, 59, 30, 0.1);
          box-shadow: 0 10px 24px rgba(13, 59, 30, 0.08);
        }
        .pu-minimal-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Enquiry Form Section */
        .pu-enquiry-section {
          padding: 1.5rem 0 clamp(3rem, 6vw, 4.75rem);
          scroll-margin-top: 6.5rem;
        }
        .pu-enquiry-grid {
          display: grid;
          grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
          gap: clamp(1.75rem, 4vw, 3rem);
          align-items: start;
        }
        .pu-enquiry-eyebrow {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #C8962E;
          margin-bottom: 0.5rem;
        }
        .pu-enquiry-heading {
          font-family: var(--font-heading);
          font-size: clamp(1.45rem, 2.5vw, 1.95rem);
          font-weight: 800;
          color: #0D3B1E;
          margin: 0 0 0.75rem;
          line-height: 1.25;
        }
        .pu-enquiry-copy {
          font-size: 0.95rem;
          color: var(--text-body);
          line-height: 1.65;
          margin: 0 0 1.35rem;
        }
        .pu-contact-box {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 1.25rem;
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-left: 4px solid #0D3B1E;
          box-shadow: var(--shadow-xs);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .pu-contact-row {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.9rem;
          color: var(--text-body);
          line-height: 1.5;
        }
        .pu-form-card {
          background: #FFFFFF;
          border-radius: 22px;
          padding: clamp(1.35rem, 3vw, 2rem);
          border: 1px solid rgba(13, 59, 30, 0.1);
          border-top: 4px solid #C8962E;
          box-shadow: 0 12px 30px rgba(13, 59, 30, 0.06);
        }
        .pu-form-fields {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .pu-form-row-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.9rem;
        }
        .pu-error {
          color: var(--coral-vibrant);
          font-size: 0.78rem;
          margin-top: 0.25rem;
        }

        @media (max-width: 900px) {
          .pu-minimal-card,
          .pu-enquiry-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
        @media (max-width: 767px) {
          .pu-minimal-header {
            padding: 3rem 0 2.25rem;
          }
          .pu-minimal-content {
            padding: 2rem 0 1.5rem;
          }
          .pu-minimal-card,
          .pu-form-card {
            border-radius: 18px;
            padding: 1.25rem;
          }
          .pu-minimal-media {
            border-radius: 14px;
          }
          .pu-form-row-2 {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default GirlsPUCollege;
