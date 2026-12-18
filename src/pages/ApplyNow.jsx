import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';
import SubpageHero from '../components/SubpageHero';

export const ApplyNow = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    email: '',
    studentName: '',
    grade: 'Nursery',
    visitDate: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isPrepared, setIsPrepared] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.parentName.trim()) {
      errs.parentName = 'Parent or Guardian full name is required';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Mobile contact number is required';
    } else if (!/^[0-9+\s-]{10,14}$/.test(formData.phone.trim())) {
      errs.phone = 'Please provide a valid 10-digit mobile number';
    }
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format';
    }
    if (!formData.studentName.trim()) {
      errs.studentName = "Student's full name is required";
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const generateRef = () => {
    return 'RIA-2026-' + Math.floor(1000 + Math.random() * 9000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const ref = generateRef();
    setSubmittedRef(ref);

    // Save record securely in browser storage
    try {
      const records = JSON.parse(localStorage.getItem('ria_admission_applications') || '[]');
      records.push({
        refId: ref,
        ...formData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('ria_admission_applications', JSON.stringify(records));
    } catch {
      // Local fallback
    }

    setIsPrepared(true);
  };

  const getWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `*Rainbow Innovative Academy - Admission Enquiry (2026-2027)*\n` +
      `*Application Ref:* ${submittedRef}\n` +
      `*Parent Name:* ${formData.parentName}\n` +
      `*Contact Phone:* ${formData.phone}\n` +
      `*Email Address:* ${formData.email}\n` +
      `*Student Name:* ${formData.studentName}\n` +
      `*Applying For Grade:* ${formData.grade}\n` +
      `*Preferred Visit Date:* ${formData.visitDate || 'To be scheduled'}\n` +
      `*Notes / Questions:* ${formData.message || 'None'}\n` +
      `-----------------------------------------\n` +
      `Dispatched via RIA Official Portal.`
    );
    return `https://wa.me/917090796666?text=${text}`;
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(`Admission Enquiry 2026-27 - ${formData.studentName} [Ref: ${submittedRef}]`);
    const body = encodeURIComponent(
      `To,\nAdmissions Committee\nRainbow Innovative Academy\nKonadasapura, Bengaluru\n\n` +
      `Dear Admissions Desk,\n\n` +
      `I would like to submit an admission enquiry for Academic Session 2026–2027:\n\n` +
      `Application Reference: ${submittedRef}\n` +
      `Parent / Guardian: ${formData.parentName}\n` +
      `Phone Number: ${formData.phone}\n` +
      `Email Address: ${formData.email}\n` +
      `Student Name: ${formData.studentName}\n` +
      `Grade Applying For: ${formData.grade}\n` +
      `Preferred Visit Date: ${formData.visitDate || 'Please advise available slots'}\n` +
      `Questions / Remarks: ${formData.message || 'None'}\n\n` +
      `Thank you,\n${formData.parentName}`
    );
    return `mailto:${schoolInfo.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleReset = () => {
    setIsPrepared(false);
    setSubmittedRef(null);
    setFormData({
      parentName: '',
      phone: '',
      email: '',
      studentName: '',
      grade: 'Nursery',
      visitDate: '',
      message: ''
    });
  };

  return (
    <div>
      {/* 1. ATMOSPHERIC EDITORIAL HERO */}
      <SubpageHero
        pageLabel="Apply Now"
        eyebrow="Session 2026–2027 Application Portal"
        titleLead="Admission Enquiry"
        titleAccent="Form"
        subtitle="Submit an enquiry for your child. Our admissions officers will promptly guide you through the next steps."
        quickFacts={[
          '2026–27 Open',
          '24h Response',
          'Campus Visit Booking'
        ]}
      />

      {/* 2. EDITORIAL LETTERHEAD ADMISSIONS FORM & INFORMATION DESK */}
      <section className="section-padding" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="container">
          <div className="ria-lh-outer">
            <span className="ria-lh-corner is-tl" aria-hidden="true" />
            <span className="ria-lh-corner is-tr" aria-hidden="true" />
            <span className="ria-lh-corner is-bl" aria-hidden="true" />
            <span className="ria-lh-corner is-br" aria-hidden="true" />

            <div className="ria-lh-grid">
              {/* Left Column — Admissions Information Desk */}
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
                    <span>Admissions Office</span>
                    <span aria-hidden="true">✦</span>
                  </span>
                  <h2 className="ria-lh-desk-title">Admissions Information Desk</h2>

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
                        <div className="ria-lh-coord-label">Phone Lines</div>
                        <p className="ria-lh-coord-val">
                          Admissions: <strong>{schoolInfo.contact.phones[0]}</strong> / Office: <strong>{schoolInfo.contact.phones[1]}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="ria-lh-coord-card">
                      <span className="ria-lh-coord-icon" aria-hidden="true">
                        <Mail size={15} />
                      </span>
                      <div>
                        <div className="ria-lh-coord-label">Email</div>
                        <p className="ria-lh-coord-val">{schoolInfo.contact.email}</p>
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

                {/* Framed Location Map */}
                <div className="ria-lh-map-frame" style={{ position: 'relative', zIndex: 1 }}>
                  <iframe
                    title="Campus Location Map"
                    src={schoolInfo.contact.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Right Column — Official Admissions Enquiry Sheet */}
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
                  <h3 className="ria-lh-form-title">Admissions Enquiry Form</h3>
                  <div className="ria-lh-form-sub">Session 2026–2027 · Official Prospectus Enquiry</div>
                </div>

                {!isPrepared ? (
                  <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <label className="ria-label" htmlFor="parentName">
                          Parent / Guardian Name <span style={{ color: '#B8860B' }}>*</span>
                        </label>
                        <input
                          id="parentName"
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleChange}
                          placeholder="e.g. Anand Sharma"
                          className="ria-input"
                        />
                        {errors.parentName && (
                          <div style={{ color: '#B8860B', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                            {errors.parentName}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.9rem' }}>
                        <div>
                          <label className="ria-label" htmlFor="phone">
                            Phone Number <span style={{ color: '#B8860B' }}>*</span>
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 9876543210"
                            className="ria-input"
                          />
                          {errors.phone && (
                            <div style={{ color: '#B8860B', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                              {errors.phone}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="ria-label" htmlFor="email">
                            Email <span style={{ color: '#B8860B' }}>*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g. anand@example.com"
                            className="ria-input"
                          />
                          {errors.email && (
                            <div style={{ color: '#B8860B', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                              {errors.email}
                            </div>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '0.9rem' }}>
                        <div>
                          <label className="ria-label" htmlFor="studentName">
                            Student Name <span style={{ color: '#B8860B' }}>*</span>
                          </label>
                          <input
                            id="studentName"
                            type="text"
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            placeholder="e.g. Rohan Sharma"
                            className="ria-input"
                          />
                          {errors.studentName && (
                            <div style={{ color: '#B8860B', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                              {errors.studentName}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="ria-label" htmlFor="grade">
                            Grade Applying For
                          </label>
                          <select
                            id="grade"
                            name="grade"
                            value={formData.grade}
                            onChange={handleChange}
                            className="ria-input"
                            style={{ cursor: 'pointer' }}
                          >
                            <option value="Pre-Nursery">Pre-Nursery</option>
                            <option value="Nursery">Nursery</option>
                            <option value="LKG">LKG</option>
                            <option value="UKG">UKG</option>
                            <option value="Class 1">Class 1</option>
                            <option value="Class 2">Class 2</option>
                            <option value="Class 3">Class 3</option>
                            <option value="Class 4">Class 4</option>
                            <option value="Class 5">Class 5</option>
                            <option value="Class 6">Class 6</option>
                            <option value="Class 7">Class 7</option>
                            <option value="Class 8">Class 8</option>
                            <option value="Class 9">Class 9</option>
                            <option value="Class 10">Class 10</option>
                            <option value="Girls PU College">Girls PU College</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="ria-label" htmlFor="visitDate">
                          Preferred Campus Visit Date (Optional)
                        </label>
                        <input
                          id="visitDate"
                          type="date"
                          name="visitDate"
                          value={formData.visitDate}
                          onChange={handleChange}
                          className="ria-input"
                        />
                      </div>

                      <div>
                        <label className="ria-label" htmlFor="message">
                          Questions or Transport Inquiries (Optional)
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows="2"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="e.g. Bus transport route inquiry..."
                          className="ria-input"
                          style={{ resize: 'vertical' }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-coral"
                        style={{ width: '100%', padding: '0.92rem', marginTop: '0.35rem', justifyContent: 'center' }}
                      >
                        <Send size={18} />
                        <span>Submit Admission Enquiry</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Real Configured Transmission Panel */
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    <div
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(13, 59, 30, 0.08)',
                        border: '1px solid rgba(212, 175, 55, 0.45)',
                        color: '#0D3B1E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.1rem'
                      }}
                    >
                      <CheckCircle2 size={30} />
                    </div>

                    <span className="ria-lh-badge" style={{ marginBottom: '0.85rem' }}>
                      Application Ref: {submittedRef}
                    </span>

                    <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.45rem', fontWeight: 700, color: '#0D3B1E', marginBottom: '0.6rem' }}>
                      Application Dossier Ready
                    </h3>

                    <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      Your enquiry for <strong>{formData.studentName}</strong> ({formData.grade}) has been formatted for the admissions desk under reference <strong>{submittedRef}</strong>.
                      <br />
                      Dispatch directly using one of the configured options below:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-coral"
                        style={{
                          padding: '0.9rem 1rem',
                          fontWeight: 700,
                          wordBreak: 'break-word',
                          textAlign: 'center',
                          justifyContent: 'center',
                          fontSize: 'clamp(0.82rem, 3vw, 0.94rem)'
                        }}
                      >
                        <MessageCircle size={18} style={{ flexShrink: 0 }} />
                        <span>Dispatch to Official WhatsApp (+91 70907 96666)</span>
                      </a>

                      <a
                        href={getMailtoUrl()}
                        className="btn-plum"
                        style={{
                          padding: '0.9rem 1rem',
                          wordBreak: 'break-word',
                          textAlign: 'center',
                          justifyContent: 'center',
                          fontSize: 'clamp(0.82rem, 3vw, 0.94rem)'
                        }}
                      >
                        <Mail size={18} style={{ flexShrink: 0 }} />
                        <span>Email to rainbowinnovativeacademy@gmail.com</span>
                      </a>
                    </div>

                    <button
                      onClick={handleReset}
                      style={{
                        fontSize: '0.85rem',
                        color: '#B8860B',
                        fontWeight: 600,
                        textDecoration: 'underline',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      ← Submit another enquiry
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ApplyNow;
