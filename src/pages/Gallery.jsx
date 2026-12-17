import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2, Camera, ChevronRight } from 'lucide-react';
import Lightbox from '../components/Lightbox';

const curatedPhotos = [
  {
    id: 1,
    title: 'Rainbow Innovative Academy Main Campus Building',
    category: 'Campus Spaces',
    description:
      'Our spacious 4,000+ sq. meter green campus in Erappa Garden, Konadasapura, designed for calm, focused learning.',
    image: '/images/school/campus-facade-main.webp',
    tags: ['Campus', 'Architecture', 'Bengaluru']
  },
  {
    id: 2,
    title: 'Interactive Smart Classroom in Session',
    category: 'Smart Classrooms',
    description:
      'High-definition touchscreen boards and CBSE-aligned visual media turning complex ideas into active discovery.',
    image: '/images/school/hero-interactive-smartclass.webp',
    tags: ['Smart Class', 'Digital Learning']
  },
  {
    id: 3,
    title: 'Secondary Composite Science Laboratory',
    category: 'Science & Labs',
    description:
      'Students investigating physical laws, chemical reactions, and biology specimens under faculty guidance.',
    image: '/images/school/highschool-science-lab.webp',
    tags: ['Physics', 'Chemistry', 'Biology']
  },
  {
    id: 4,
    title: 'Networked Computer & Coding Laboratory',
    category: 'Science & Labs',
    description:
      'Dedicated workstations equipping learners with algorithmic thinking, coding fluency, and digital literacy.',
    image: '/images/school/computer-technology-lab.jpg',
    tags: ['Computer Lab', 'Coding']
  },
  {
    id: 5,
    title: 'Kindergarten Play-Way Learning Center',
    category: 'Smart Classrooms',
    description:
      'Sensory-rich early years classrooms crafted for motor coordination, storytelling, and joyful social play.',
    image: '/images/school/kindergarten-classroom.webp',
    tags: ['Early Years', 'Play-Way']
  },
  {
    id: 6,
    title: 'Expansive Sports Grounds & Athletics Field',
    category: 'Sports & Fitness',
    description:
      'Open-air athletics grounds hosting daily physical training, football, cricket, and inter-house championships.',
    image: '/images/school/sports-athletics-field.jpg',
    tags: ['Athletics', 'Sports Day']
  },
  {
    id: 7,
    title: 'Track & Field Sprint Events',
    category: 'Sports & Fitness',
    description:
      'Young athletes building stamina, teamwork, and sportsmanship on our campus sprint lanes.',
    image: '/images/school/primary-sports-track.webp',
    tags: ['Track & Field', 'Vitality']
  },
  {
    id: 8,
    title: 'Performing Arts, Classical Dance & Music Studio',
    category: 'Arts & Celebrations',
    description:
      'Stage performances celebrating classical and folk traditions, choir, rhythm, and expressive theatre.',
    image: '/images/school/cultural-dance-music.webp',
    tags: ['Performing Arts', 'Culture']
  },
  {
    id: 9,
    title: 'Creative Fine Arts & Clay Sculpture Studio',
    category: 'Arts & Celebrations',
    description:
      'Hands-on painting, pottery, and craft sessions nurturing fine motor skills and creative confidence.',
    image: '/images/school/primary-art-creative.webp',
    tags: ['Fine Arts', 'Creativity']
  },
  {
    id: 10,
    title: 'Primary Reading Sanctuary & Library Resource Hub',
    category: 'Campus Spaces',
    description:
      'A quiet sanctuary stocked with curated books, encyclopedias, and periodicals inspiring lifelong reading.',
    image: '/images/school/primary-library-reading.webp',
    tags: ['Library', 'Reading']
  },
  {
    id: 11,
    title: 'Student Morning Assembly & Public Presentation',
    category: 'Arts & Celebrations',
    description:
      'Nurturing stage presence, eloquence, and leadership through morning assemblies and student addresses.',
    image: '/images/school/student-assembly-presentation.webp',
    tags: ['Assembly', 'Leadership']
  },
  {
    id: 12,
    title: 'Community Outreach & Environmental Initiative',
    category: 'Arts & Celebrations',
    description:
      'Students leading green campus drives and civic responsibility initiatives across East Bengaluru.',
    image: '/images/school/community-service-initiative.webp',
    tags: ['Community', 'Sustainability']
  },
  {
    id: 13,
    title: 'Lush Green Campus Courtyard & Open Grounds',
    category: 'Campus Spaces',
    description:
      'Tree-lined walkways and open outdoor spaces providing a serene, distraction-free learning environment.',
    image: '/images/school/facility-lush-campus.webp',
    tags: ['Green Campus', 'Environment']
  },
  {
    id: 14,
    title: 'LKG Foundational Literacy & Activity Session',
    category: 'Smart Classrooms',
    description:
      'Interactive phonics, tactile number games, and collaborative circle-time for lower kindergarten learners.',
    image: '/images/school/lkg-classroom.webp',
    tags: ['LKG', 'Early Literacy']
  },
  {
    id: 15,
    title: 'UKG Readiness & Guided Discovery Studio',
    category: 'Smart Classrooms',
    description:
      'Preparing confident young learners for primary school through structured inquiry and creative expression.',
    image: '/images/school/ukg-classroom.webp',
    tags: ['UKG', 'Readiness']
  },
  {
    id: 16,
    title: 'Primary Hands-On Science Inquiry',
    category: 'Science & Labs',
    description:
      'Curiosity-driven experiments helping primary students observe, question, and understand everyday science.',
    image: '/images/school/primary-science-experiment.webp',
    tags: ['STEM', 'Primary']
  },
  {
    id: 17,
    title: 'Collaborative High School Study Group',
    category: 'Smart Classrooms',
    description:
      'Focused peer discussions and faculty mentoring preparing secondary students for CBSE board excellence.',
    image: '/images/school/highschool-study-group.webp',
    tags: ['High School', 'CBSE']
  },
  {
    id: 18,
    title: 'Primary Debate & Public Speaking Forum',
    category: 'Arts & Celebrations',
    description:
      'Building critical thinking, articulation, and poise through structured classroom debates and elocution.',
    image: '/images/school/primary-debate-speaking.webp',
    tags: ['Debate', 'Communication']
  }
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loadedIds, setLoadedIds] = useState({});
  const touchStartX = useRef(null);
  const pillsTrackRef = useRef(null);

  const markImageLoaded = useCallback((id) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  // Dynamically generate category pills from existing gallery content
  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(curatedPhotos.map((p) => p.category)));
    return [
      { id: 'All', label: 'All' },
      ...uniqueCats.map((cat) => ({ id: cat, label: cat }))
    ];
  }, []);

  const filteredPhotos = useMemo(() => {
    return activeCategory === 'All'
      ? curatedPhotos
      : curatedPhotos.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const total = filteredPhotos.length;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setActiveIndex(0);
    setLightboxIndex(null);
  };

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Autoplay every 5s; pause on hover, interaction, reduced-motion, or when lightbox is open
  useEffect(() => {
    if (isPaused || lightboxIndex !== null || total <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      goNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, total, goNext]);

  // Keyboard navigation when lightbox is closed
  useEffect(() => {
    if (lightboxIndex !== null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setIsPaused(true);
        goPrev();
      } else if (e.key === 'ArrowRight') {
        setIsPaused(true);
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    if (e.touches && e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !e.changedTouches?.length) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  // Compute shortest circular offset so every photo keeps a stable key and slides smoothly
  const getCircularOffset = (index) => {
    if (total <= 1) return 0;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getOffsetClass = (offset) => {
    if (offset === 0) return 'offset-0';
    if (offset === -1) return 'offset--1';
    if (offset === 1) return 'offset-1';
    if (offset === -2) return 'offset--2';
    if (offset === 2) return 'offset-2';
    return offset < 0 ? 'offset-off-left' : 'offset-off-right';
  };

  const activePhoto = filteredPhotos[activeIndex] || null;

  return (
    <div className="gallery-showcase-page">
      {/* Desktop backdrop strip for floating glass navbar */}
      <div className="gallery-nav-backdrop" aria-hidden="true" />

      <section className="gallery-showcase-section">
        <div className="container">
          {/* 1. Minimal Centered Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="gallery-header-block"
          >
            <span className="gallery-eyebrow">GALLERY</span>
            <h1 className="gallery-main-title">
              <span style={{ fontStyle: 'italic', fontWeight: 600, color: '#0D3B1E' }}>Our </span>
              <span
                style={{
                  fontStyle: 'normal',
                  fontWeight: 700,
                  background: 'linear-gradient(90deg, #B8860B 0%, #C8962E 50%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Gallery
              </span>
            </h1>
            <p className="gallery-subtitle">
              A glimpse into our moments, memories and experiences.
            </p>
          </motion.div>

          {/* 2. Dynamic Category Filter Pills */}
          <div className="gallery-pills-wrap" role="tablist" aria-label="Gallery Categories">
            <div className="ria-mobile-scroll-box" style={{ justifyContent: 'center' }}>
              <div ref={pillsTrackRef} className="gallery-pills-track">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`gallery-cat-pill ${isActive ? 'is-active' : ''}`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (pillsTrackRef.current) {
                    pillsTrackRef.current.scrollBy({ left: 160, behavior: 'smooth' });
                  }
                }}
                className="ria-mobile-scroll-arrow"
                aria-label="Scroll categories right"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 3. Overlapping Coverflow Image Carousel */}
          {total > 0 ? (
            <div
              className="gallery-carousel-wrapper"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="gallery-carousel-stage">
                {filteredPhotos.map((photo, index) => {
                  const offset = getCircularOffset(index);
                  const isCenter = offset === 0;
                  const isLoaded = !!loadedIds[photo.id];
                  const isVisible = Math.abs(offset) <= 2;

                  return (
                    <button
                      key={photo.id}
                      type="button"
                      tabIndex={isVisible ? 0 : -1}
                      aria-hidden={!isVisible}
                      onClick={() => {
                        if (!isVisible) return;
                        if (isCenter) {
                          setLightboxIndex(index);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      className={`gallery-slide-card ${getOffsetClass(offset)} ${isLoaded ? 'is-loaded' : 'is-loading'}`}
                      aria-label={
                        isCenter
                          ? `Open ${photo.title} in lightbox`
                          : `View ${photo.title}`
                      }
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        loading={Math.abs(offset) <= 2 ? 'eager' : 'lazy'}
                        onLoad={() => markImageLoaded(photo.id)}
                        className={`gallery-slide-img ${isLoaded ? 'is-loaded' : ''}`}
                      />

                      {isCenter && (
                        <>
                          <span className="gallery-slide-expand" aria-hidden="true">
                            <Maximize2 size={15} />
                          </span>
                          <div className="gallery-slide-caption">
                            <span className="gallery-slide-cat">{photo.category}</span>
                            <div className="gallery-slide-title">{photo.title}</div>
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 4. Previous / Next Circular Controls */}
              <div className="gallery-controls-row">
                <button
                  type="button"
                  onClick={goPrev}
                  className="gallery-arrow-btn is-prev"
                  aria-label="Previous image"
                >
                  <ArrowLeft size={18} className="gallery-arrow-icon" />
                </button>

                {activePhoto && (
                  <span className="gallery-counter-pill">
                    {activeIndex + 1} / {total}
                  </span>
                )}

                <button
                  type="button"
                  onClick={goNext}
                  className="gallery-arrow-btn is-next"
                  aria-label="Next image"
                >
                  <ArrowRight size={18} className="gallery-arrow-icon" />
                </button>
              </div>
            </div>
          ) : (
            <div className="gallery-empty-state">
              <Camera size={32} color="#C8962E" />
              <p>No gallery photographs available in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <Lightbox
          item={filteredPhotos[lightboxIndex]}
          currentIndex={lightboxIndex}
          total={filteredPhotos.length}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)
          }
          onNext={() =>
            setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length)
          }
        />
      )}

      <style>{`
        .gallery-showcase-page {
          background-color: #FAF9F6;
          min-height: 82vh;
          overflow-x: hidden;
        }
        .gallery-nav-backdrop {
          display: none;
        }
        @media (min-width: 1081px) {
          .gallery-nav-backdrop {
            display: block;
            height: 108px;
            background: linear-gradient(145deg, #06220B 0%, #0D3B1E 100%);
            border-bottom: 2px solid rgba(212, 175, 55, 0.45);
          }
        }

        .gallery-showcase-section {
          padding: clamp(1.75rem, 3vw, 2.5rem) 0 clamp(2.25rem, 4vw, 3rem);
        }

        /* Header */
        .gallery-header-block {
          text-align: center;
          max-width: 580px;
          margin: 0 auto 1.35rem;
        }
        .gallery-eyebrow {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C8962E;
          margin-bottom: 0.55rem;
        }
        .gallery-main-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.1rem, 4vw, 3.1rem);
          font-weight: 700;
          color: #0D3B1E;
          margin: 0 0 0.65rem;
          line-height: 1.15;
        }
        .gallery-subtitle {
          font-size: clamp(0.95rem, 1.2vw, 1.05rem);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* Category Pills */
        .gallery-pills-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .gallery-pills-track {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          overflow-x: auto;
          max-width: 100%;
          padding: 0.25rem 0.25rem;
          scrollbar-width: none;
        }
        .gallery-pills-track::-webkit-scrollbar {
          display: none;
        }
        .gallery-cat-pill {
          flex-shrink: 0;
          padding: 0.52rem 1.15rem;
          border-radius: 9999px;
          font-family: var(--font-heading);
          font-size: 0.84rem;
          font-weight: 600;
          color: #0D3B1E;
          background-color: #FFFFFF;
          border: 1px solid rgba(13, 59, 30, 0.18);
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.22s ease;
        }
        .gallery-cat-pill:hover {
          border-color: #C8962E;
          color: #C8962E;
        }
        .gallery-cat-pill.is-active {
          background-color: #0D3B1E;
          border-color: #0D3B1E;
          color: #FFFFFF;
          box-shadow: 0 6px 18px rgba(13, 59, 30, 0.2);
        }

        /* Overlapping Coverflow Carousel */
        .gallery-carousel-wrapper {
          position: relative;
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
        }
        .gallery-carousel-stage {
          position: relative;
          height: 385px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          perspective: 1200px;
          transform-style: preserve-3d;
        }
        .gallery-slide-card {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 280px;
          height: 355px;
          border-radius: 22px;
          overflow: hidden;
          border: 2px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 18px 42px rgba(13, 59, 30, 0.18);
          cursor: pointer;
          padding: 0;
          background: #103A1F;
          will-change: transform, opacity;
          backface-visibility: hidden;
          transition: transform 0.52s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.45s ease,
            box-shadow 0.32s ease,
            border-color 0.32s ease,
            filter 0.32s ease;
        }
        .gallery-slide-card.offset-0 {
          transform: translate3d(-50%, -50%, 0) rotateY(0deg) scale(1);
          z-index: 5;
          opacity: 1;
          border-color: rgba(212, 175, 55, 0.65);
          box-shadow: 0 24px 54px rgba(13, 59, 30, 0.28);
        }
        .gallery-slide-card.offset-0:hover {
          box-shadow: 0 30px 64px rgba(13, 59, 30, 0.36), 0 0 0 1px rgba(212, 175, 55, 0.4);
          border-color: #C8962E;
        }
        .gallery-slide-card.offset-0:hover .gallery-slide-img.is-loaded {
          transform: scale(1.04);
        }
        .gallery-slide-card.offset--1 {
          transform: translate3d(calc(-50% - 220px), -50%, -40px) rotateY(10deg) scale(0.84);
          z-index: 3;
          opacity: 0.95;
        }
        .gallery-slide-card.offset-1 {
          transform: translate3d(calc(-50% + 220px), -50%, -40px) rotateY(-10deg) scale(0.84);
          z-index: 3;
          opacity: 0.95;
        }
        .gallery-slide-card.offset--1:hover {
          transform: translate3d(calc(-50% - 220px), -50%, -30px) rotateY(7deg) scale(0.87);
          filter: brightness(1.08);
          box-shadow: 0 22px 46px rgba(13, 59, 30, 0.24);
        }
        .gallery-slide-card.offset-1:hover {
          transform: translate3d(calc(-50% + 220px), -50%, -30px) rotateY(-7deg) scale(0.87);
          filter: brightness(1.08);
          box-shadow: 0 22px 46px rgba(13, 59, 30, 0.24);
        }
        .gallery-slide-card.offset--2 {
          transform: translate3d(calc(-50% - 395px), -50%, -80px) rotateY(15deg) scale(0.68);
          z-index: 1;
          opacity: 0.78;
        }
        .gallery-slide-card.offset-2 {
          transform: translate3d(calc(-50% + 395px), -50%, -80px) rotateY(-15deg) scale(0.68);
          z-index: 1;
          opacity: 0.78;
        }
        .gallery-slide-card.offset--2:hover,
        .gallery-slide-card.offset-2:hover {
          opacity: 0.92;
          filter: brightness(1.08);
        }
        .gallery-slide-card.offset-off-left {
          transform: translate3d(calc(-50% - 520px), -50%, -120px) rotateY(18deg) scale(0.55);
          z-index: 0;
          opacity: 0;
          pointer-events: none;
        }
        .gallery-slide-card.offset-off-right {
          transform: translate3d(calc(-50% + 520px), -50%, -120px) rotateY(-18deg) scale(0.55);
          z-index: 0;
          opacity: 0;
          pointer-events: none;
        }
        .gallery-slide-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          opacity: 0;
          transform: scale(1);
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
        }
        .gallery-slide-img.is-loaded {
          opacity: 1;
        }
        .gallery-slide-card.offset--1:hover .gallery-slide-img.is-loaded,
        .gallery-slide-card.offset-1:hover .gallery-slide-img.is-loaded {
          transform: scale(1.03);
        }
        .gallery-slide-expand {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(13, 59, 30, 0.75);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.22s ease;
        }
        .gallery-slide-card.offset-0:hover .gallery-slide-expand {
          opacity: 1;
        }
        .gallery-slide-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 2.25rem 1.15rem 1rem;
          background: linear-gradient(to top, rgba(6, 34, 11, 0.92) 0%, rgba(6, 34, 11, 0.55) 60%, transparent 100%);
          text-align: left;
          color: #FFFFFF;
        }
        .gallery-slide-cat {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #F3C669;
          margin-bottom: 0.2rem;
        }
        .gallery-slide-title {
          font-family: var(--font-heading);
          font-size: 0.94rem;
          font-weight: 700;
          line-height: 1.3;
          color: #FFFFFF;
        }

        /* Controls */
        .gallery-controls-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        .gallery-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1.5px solid rgba(13, 59, 30, 0.24);
          color: #0D3B1E;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(13, 59, 30, 0.06);
          transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
        }
        .gallery-arrow-icon {
          transition: transform 0.22s ease;
        }
        .gallery-arrow-btn:hover {
          background: #0D3B1E;
          border-color: #0D3B1E;
          color: #FFFFFF;
          transform: scale(1.06);
          box-shadow: 0 8px 20px rgba(13, 59, 30, 0.2);
        }
        .gallery-arrow-btn.is-prev:hover .gallery-arrow-icon {
          transform: translateX(-3px);
        }
        .gallery-arrow-btn.is-next:hover .gallery-arrow-icon {
          transform: translateX(3px);
        }
        .gallery-arrow-btn:active {
          transform: scale(0.94);
        }
        .gallery-counter-pill {
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--text-muted);
          min-width: 52px;
          text-align: center;
        }

        .gallery-empty-state {
          text-align: center;
          padding: 4rem 1.5rem;
          color: var(--text-muted);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .gallery-carousel-stage {
            height: 380px;
          }
          .gallery-slide-card {
            width: 265px;
            height: 345px;
          }
          .gallery-slide-card.offset--1 {
            transform: translate3d(calc(-50% - 175px), -50%, -40px) rotateY(10deg) scale(0.84);
          }
          .gallery-slide-card.offset-1 {
            transform: translate3d(calc(-50% + 175px), -50%, -40px) rotateY(-10deg) scale(0.84);
          }
          .gallery-slide-card.offset--2 {
            transform: translate3d(calc(-50% - 310px), -50%, -80px) rotateY(15deg) scale(0.68);
          }
          .gallery-slide-card.offset-2 {
            transform: translate3d(calc(-50% + 310px), -50%, -80px) rotateY(-15deg) scale(0.68);
          }
        }

        /* Mobile */
        @media (max-width: 767px) {
          .gallery-showcase-section {
            padding: 2rem 0 3rem;
          }
          .gallery-header-block {
            margin-bottom: 1.35rem;
          }
          .gallery-pills-wrap {
            margin-bottom: 1.5rem;
          }
          .gallery-carousel-stage {
            height: 330px;
          }
          .gallery-slide-card {
            width: 230px;
            height: 300px;
            border-radius: 18px;
          }
          .gallery-slide-card.offset--1 {
            transform: translate3d(calc(-50% - 110px), -50%, -35px) rotateY(9deg) scale(0.82);
          }
          .gallery-slide-card.offset-1 {
            transform: translate3d(calc(-50% + 110px), -50%, -35px) rotateY(-9deg) scale(0.82);
          }
          .gallery-slide-card.offset--2,
          .gallery-slide-card.offset-2 {
            opacity: 0;
            pointer-events: none;
          }
          .gallery-slide-expand {
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-slide-card,
          .gallery-slide-img,
          .gallery-arrow-btn,
          .gallery-arrow-icon {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
