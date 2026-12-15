import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2, Plus, ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Lightbox from '../components/Lightbox';

const INITIAL_VISIBLE_COUNT = 8;
const LOAD_MORE_STEP = 8;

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

const categories = [
  { id: 'All', label: 'All Moments' },
  { id: 'Campus Spaces', label: 'Campus Spaces' },
  { id: 'Smart Classrooms', label: 'Smart Classrooms' },
  { id: 'Science & Labs', label: 'Science & Labs' },
  { id: 'Sports & Fitness', label: 'Sports & Fitness' },
  { id: 'Arts & Celebrations', label: 'Arts & Celebrations' }
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedItemIndex, setSelectedItemIndex] = useState(null);
  const filterScrollRef = useRef(null);

  const scrollCategoriesRight = () => {
    if (filterScrollRef.current) {
      filterScrollRef.current.scrollBy({ left: 160, behavior: 'smooth' });
    }
  };

  const filteredPhotos = useMemo(() => {
    return activeCategory === 'All'
      ? curatedPhotos
      : curatedPhotos.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const displayedPhotos = useMemo(
    () => filteredPhotos.slice(0, visibleCount),
    [filteredPhotos, visibleCount]
  );

  const remainingCount = Math.max(0, filteredPhotos.length - displayedPhotos.length);

  const categoryCounts = useMemo(() => {
    const counts = { All: curatedPhotos.length };
    curatedPhotos.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setSelectedItemIndex(null);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + LOAD_MORE_STEP);
  };

  const openLightbox = (index) => setSelectedItemIndex(index);
  const closeLightbox = () => setSelectedItemIndex(null);
  const handlePrev = () =>
    setSelectedItemIndex((prev) => (prev > 0 ? prev - 1 : filteredPhotos.length - 1));
  const handleNext = () =>
    setSelectedItemIndex((prev) => (prev < filteredPhotos.length - 1 ? prev + 1 : 0));

  return (
    <div className="gallery-page">
      {/* ==========================================================================
          1. EDITORIAL HERO SECTION (Photographic Backdrop + Split Preview)
          ========================================================================== */}
      <section className="gallery-hero">
        <img
          src="/images/school/hero-campus-banner.webp"
          alt="Rainbow Innovative Academy Campus"
          className="gallery-hero-bg"
        />
        <div className="gallery-hero-overlay" />

        <div className="container gallery-hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="gallery-hero-copy"
          >
            <span className="badge-dark-yellow gallery-hero-eyebrow">
              <Camera size={13} />
              <span>LIFE AT RAINBOW</span>
            </span>

            <h1 className="gallery-hero-title">Moments That Make Us</h1>

            <p className="gallery-hero-desc">
              Step inside our green Bengaluru campus—where smart classrooms, scientific inquiry,
              athletic spirit, and creative arts come alive every single day.
            </p>

            <div className="gallery-hero-meta">
              <div className="gallery-hero-stat">
                <span className="gallery-hero-stat-val">{curatedPhotos.length}</span>
                <span className="gallery-hero-stat-label">Curated Moments</span>
              </div>
              <div className="gallery-hero-divider" />
              <div className="gallery-hero-stat">
                <span className="gallery-hero-stat-val">5</span>
                <span className="gallery-hero-stat-label">Campus Themes</span>
              </div>
              <div className="gallery-hero-divider" />
              <div className="gallery-hero-stat">
                <span className="gallery-hero-stat-val">4,000+</span>
                <span className="gallery-hero-stat-label">Sq. M Campus</span>
              </div>
            </div>
          </motion.div>

          {/* Desktop Split Editorial Photo Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="gallery-hero-collage"
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                openLightbox(0);
              }}
              className="gallery-collage-main"
              aria-label="Open Rainbow Innovative Academy Main Campus Building in Lightbox"
            >
              <img
                src="/images/school/campus-facade-main.webp"
                alt="Rainbow Innovative Academy Main Campus Building"
              />
              <div className="gallery-collage-caption">
                <span>Campus Spaces</span>
                <strong>Main Campus Facade</strong>
              </div>
            </button>

            <div className="gallery-collage-stack">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  openLightbox(1);
                }}
                className="gallery-collage-sub"
                aria-label="Open Interactive Smart Classroom in Lightbox"
              >
                <img
                  src="/images/school/hero-interactive-smartclass.webp"
                  alt="Interactive Smart Classroom"
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  openLightbox(7);
                }}
                className="gallery-collage-sub"
                aria-label="Open Performing Arts Studio in Lightbox"
              >
                <img
                  src="/images/school/cultural-dance-music.webp"
                  alt="Performing Arts Studio"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================================
          2. CATEGORY FILTER & EDITORIAL MASONRY GALLERY
          ========================================================================== */}
      <section className="section-padding section-cream gallery-main-section">
        <div className="container">
          {/* Category Filter Bar */}
          <div className="gallery-filter-header">
            <div className="gallery-filter-scroll-wrap">
              <div
                ref={filterScrollRef}
                className="gallery-filter-pills"
                role="tablist"
                aria-label="Gallery Categories"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`gallery-filter-pill ${isActive ? 'is-active' : ''}`}
                    >
                      <span>{cat.label}</span>
                      <span className="gallery-pill-count">{categoryCounts[cat.id] || 0}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={scrollCategoriesRight}
                className="gallery-filter-slide-hint"
                aria-label="Scroll categories right"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="gallery-mobile-swipe-caption" aria-hidden="true">
              <span>Slide for more categories</span>
              <ChevronRight size={13} />
            </div>
          </div>

          {/* Editorial Masonry Grid */}
          <motion.div layout className="gallery-masonry-grid">
            <AnimatePresence mode="popLayout">
              {displayedPhotos.map((item, index) => {
                const masonryClass = `masonry-tile-${index % 12}`;
                const mobileFeatured = index % 3 === 0 ? 'mobile-featured-tile' : '';
                return (
                  <motion.article
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.24) }}
                    className={`gallery-tile ${masonryClass} ${mobileFeatured}`}
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(index)}
                      className="gallery-tile-trigger"
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="gallery-tile-img"
                      />

                      <div className="gallery-tile-overlay" />

                      <span className="gallery-tile-badge">{item.category}</span>

                      <span className="gallery-tile-expand" aria-hidden="true">
                        <Maximize2 size={15} />
                      </span>

                      <div className="gallery-tile-content">
                        <h3 className="gallery-tile-title">{item.title}</h3>
                        <p className="gallery-tile-desc">{item.description}</p>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Load More & Campus Visit CTA */}
          <div className="gallery-footer-actions">
            {remainingCount > 0 && (
              <button
                type="button"
                onClick={handleLoadMore}
                className="btn-plum gallery-load-more-btn"
              >
                <Plus size={18} />
                <span>
                  Load More Moments ({Math.min(remainingCount, LOAD_MORE_STEP)} of {remainingCount} remaining)
                </span>
              </button>
            )}

            <div className="gallery-visit-strip">
              <div>
                <span className="gallery-visit-eyebrow">EXPERIENCE IT IN PERSON</span>
                <h3 className="gallery-visit-title">Schedule a Guided Campus Tour</h3>
              </div>
              <Link to="/apply" className="btn-coral">
                <span>Book a Campus Visit</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer (uses full filteredPhotos for seamless next/prev across category) */}
      {selectedItemIndex !== null && (
        <Lightbox
          item={filteredPhotos[selectedItemIndex]}
          total={filteredPhotos.length}
          currentIndex={selectedItemIndex}
          onClose={closeLightbox}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      <style>{`
        /* ==========================================================================
           HERO SECTION
           ========================================================================== */
        .gallery-hero {
          position: relative;
          background-color: var(--plum-dark);
          color: var(--cream-warm);
          overflow: hidden;
          padding: clamp(5.75rem, 8.5vw, 7.25rem) 0 clamp(3rem, 5vw, 4.25rem);
        }
        .gallery-hero-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.38;
          z-index: 0;
        }
        .gallery-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(6, 34, 11, 0.94) 0%,
            rgba(10, 54, 18, 0.84) 55%,
            rgba(6, 34, 11, 0.94) 100%
          );
          z-index: 1;
        }
        .gallery-hero-inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
          gap: clamp(2rem, 4vw, 3.5rem);
          align-items: center;
        }
        .gallery-hero-eyebrow {
          margin-bottom: 1rem;
        }
        .gallery-hero-title {
          font-size: clamp(2.1rem, 4.6vw, 3.65rem);
          font-weight: 800;
          color: var(--cream-warm);
          line-height: 1.12;
          letter-spacing: -0.025em;
          margin-bottom: 1rem;
        }
        .gallery-hero-desc {
          font-size: clamp(0.96rem, 1.35vw, 1.12rem);
          color: var(--text-light-muted);
          line-height: 1.65;
          max-width: 560px;
          margin-bottom: 1.75rem;
        }
        .gallery-hero-meta {
          display: inline-flex;
          align-items: center;
          gap: 1.25rem;
          padding: 0.85rem 1.35rem;
          background: rgba(6, 34, 11, 0.72);
          border: 1px solid rgba(242, 202, 82, 0.28);
          border-radius: 16px;
          backdrop-filter: blur(10px);
        }
        .gallery-hero-stat {
          display: flex;
          flex-direction: column;
        }
        .gallery-hero-stat-val {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--yellow-sunshine);
          line-height: 1.15;
        }
        .gallery-hero-stat-label {
          font-size: 0.72rem;
          color: var(--text-light-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 0.15rem;
        }
        .gallery-hero-divider {
          width: 1px;
          height: 28px;
          background: rgba(242, 202, 82, 0.25);
        }

        /* Desktop Hero Photo Collage */
        .gallery-hero-collage {
          display: grid;
          grid-template-columns: 1.35fr 0.85fr;
          gap: 0.85rem;
          height: 310px;
        }
        .gallery-collage-main,
        .gallery-collage-sub {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(242, 202, 82, 0.28);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
          padding: 0;
          cursor: pointer;
          background: var(--plum-deep);
        }
        .gallery-collage-main img,
        .gallery-collage-sub img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gallery-collage-main:hover img,
        .gallery-collage-sub:hover img {
          transform: scale(1.06);
        }
        .gallery-collage-stack {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 0.85rem;
          height: 100%;
        }
        .gallery-collage-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.75rem 1rem 0.9rem;
          background: linear-gradient(to top, rgba(6, 34, 11, 0.92), transparent);
          text-align: left;
          display: flex;
          flex-direction: column;
        }
        .gallery-collage-caption span {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--yellow-sunshine);
          font-weight: 700;
        }
        .gallery-collage-caption strong {
          font-size: 0.95rem;
          color: #FFFFFF;
          font-weight: 700;
        }

        /* ==========================================================================
           CATEGORY FILTER BAR
           ========================================================================== */
        .gallery-filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
        }
        .gallery-filter-scroll-wrap {
          position: relative;
          width: 100%;
          min-width: 0;
        }
        .gallery-filter-slide-hint,
        .gallery-mobile-swipe-caption {
          display: none;
        }
        .gallery-filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }
        .gallery-filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.58rem 1.15rem;
          border-radius: 9999px;
          font-family: var(--font-heading);
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--text-dark);
          background: #FFFFFF;
          border: 1.5px solid var(--border-medium);
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .gallery-filter-pill:hover {
          border-color: var(--plum-deep);
          transform: translateY(-1px);
        }
        .gallery-filter-pill.is-active {
          background: var(--plum-deep);
          border-color: var(--plum-deep);
          color: #FFFFFF;
          box-shadow: 0 8px 20px rgba(10, 54, 18, 0.22);
        }
        .gallery-pill-count {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.12rem 0.48rem;
          border-radius: 9999px;
          background: var(--cream-surface);
          color: var(--plum-deep);
        }
        .gallery-filter-pill.is-active .gallery-pill-count {
          background: rgba(242, 202, 82, 0.22);
          color: var(--yellow-sunshine);
        }

        /* ==========================================================================
           DESKTOP ASYMMETRIC EDITORIAL MASONRY (12-Column Dense Rhythm)
           ========================================================================== */
        .gallery-masonry-grid {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          grid-auto-rows: 175px;
          grid-auto-flow: dense;
          gap: 1.25rem;
        }
        .masonry-tile-0 { grid-column: span 6; grid-row: span 2; }
        .masonry-tile-1 { grid-column: span 3; grid-row: span 1; }
        .masonry-tile-2 { grid-column: span 3; grid-row: span 2; }
        .masonry-tile-3 { grid-column: span 3; grid-row: span 1; }
        .masonry-tile-4 { grid-column: span 4; grid-row: span 2; }
        .masonry-tile-5 { grid-column: span 5; grid-row: span 1; }
        .masonry-tile-6 { grid-column: span 3; grid-row: span 1; }
        .masonry-tile-7 { grid-column: span 8; grid-row: span 1; }
        .masonry-tile-8 { grid-column: span 3; grid-row: span 2; }
        .masonry-tile-9 { grid-column: span 6; grid-row: span 2; }
        .masonry-tile-10 { grid-column: span 3; grid-row: span 1; }
        .masonry-tile-11 { grid-column: span 3; grid-row: span 1; }

        .gallery-tile {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          background: var(--plum-deep);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border-light);
        }
        .gallery-tile-trigger {
          position: relative;
          width: 100%;
          height: 100%;
          display: block;
          padding: 0;
          border: none;
          background: none;
          text-align: left;
          cursor: pointer;
        }
        .gallery-tile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gallery-tile-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(6, 34, 11, 0.92) 0%,
            rgba(10, 54, 18, 0.35) 50%,
            rgba(6, 34, 11, 0.12) 100%
          );
          opacity: 0.82;
          transition: opacity 0.35s ease;
        }
        .gallery-tile-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(6, 34, 11, 0.84);
          color: var(--yellow-sunshine);
          border: 1px solid rgba(242, 202, 82, 0.35);
          font-family: var(--font-heading);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          backdrop-filter: blur(6px);
          z-index: 2;
        }
        .gallery-tile-expand {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(6, 34, 11, 0.84);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(6px);
          opacity: 0;
          transform: scale(0.9);
          transition: all 0.28s ease;
          z-index: 2;
        }
        .gallery-tile-content {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.25rem 1.35rem;
          z-index: 2;
        }
        .gallery-tile-title {
          font-size: 1.02rem;
          font-weight: 700;
          color: var(--cream-warm);
          line-height: 1.3;
          margin: 0;
        }
        .gallery-tile-desc {
          font-size: 0.82rem;
          color: var(--text-light-muted);
          line-height: 1.45;
          margin-top: 0.35rem;
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: all 0.35s ease;
        }

        @media (hover: hover) {
          .gallery-tile:hover .gallery-tile-img {
            transform: scale(1.06);
          }
          .gallery-tile:hover .gallery-tile-overlay {
            opacity: 0.96;
          }
          .gallery-tile:hover .gallery-tile-expand {
            opacity: 1;
            transform: scale(1);
          }
          .gallery-tile:hover .gallery-tile-desc {
            max-height: 60px;
            opacity: 1;
          }
        }

        /* ==========================================================================
           LOAD MORE & VISIT STRIP
           ========================================================================== */
        .gallery-footer-actions {
          margin-top: 2.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }
        .gallery-visit-strip {
          width: 100%;
          background: var(--plum-deep);
          color: var(--cream-warm);
          border-radius: 22px;
          padding: clamp(1.35rem, 3vw, 2.25rem) clamp(1.25rem, 3.5vw, 2.5rem);
          border-top: 4px solid var(--yellow-sunshine);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
          box-shadow: var(--shadow-plum);
        }
        .gallery-visit-eyebrow {
          display: block;
          font-family: var(--font-heading);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--yellow-sunshine);
          margin-bottom: 0.25rem;
        }
        .gallery-visit-title {
          font-size: clamp(1.25rem, 2.4vw, 1.65rem);
          font-weight: 800;
          color: #FFFFFF;
          margin: 0;
        }

        /* ==========================================================================
           TABLET (768px - 1024px)
           ========================================================================== */
        @media (max-width: 1024px) {
          .gallery-hero-inner {
            grid-template-columns: minmax(0, 1fr);
          }
          .gallery-hero-collage {
            display: none;
          }
          .gallery-masonry-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: 230px;
            gap: 1rem;
          }
          .masonry-tile-0,
          .masonry-tile-1,
          .masonry-tile-2,
          .masonry-tile-3,
          .masonry-tile-4,
          .masonry-tile-5,
          .masonry-tile-6,
          .masonry-tile-7,
          .masonry-tile-8,
          .masonry-tile-9,
          .masonry-tile-10,
          .masonry-tile-11 {
            grid-column: span 1;
            grid-row: span 1;
          }
          .mobile-featured-tile {
            grid-column: span 2 !important;
          }
        }

        /* ==========================================================================
           MOBILE (< 768px)
           ========================================================================== */
        @media (max-width: 767px) {
          .gallery-page {
            width: 100%;
            max-width: 100%;
          }
          .gallery-hero {
            padding: 2.25rem 0 2rem;
          }
          .gallery-hero-inner,
          .gallery-hero-copy {
            min-width: 0;
            max-width: 100%;
          }
          .gallery-hero-title {
            font-size: 1.85rem;
            overflow-wrap: break-word;
          }
          .gallery-hero-desc {
            font-size: 0.9rem;
            margin-bottom: 1.15rem;
          }
          .gallery-hero-meta {
            display: flex;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            justify-content: space-between;
            padding: 0.7rem 0.85rem;
            gap: 0.45rem;
            border-radius: 14px;
          }
          .gallery-hero-stat {
            min-width: 0;
            flex: 1;
            text-align: center;
          }
          .gallery-hero-stat-val {
            font-size: 1rem;
          }
          .gallery-hero-stat-label {
            font-size: 0.62rem;
          }
          .gallery-main-section {
            padding: 1.75rem 0 2.5rem !important;
          }
          .gallery-filter-header {
            flex-direction: column;
            align-items: stretch;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            gap: 0.65rem;
            margin-bottom: 1.15rem;
            padding-bottom: 0.85rem;
          }
          .gallery-filter-scroll-wrap {
            position: relative;
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .gallery-filter-pills {
            display: flex;
            flex-wrap: nowrap;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            padding-bottom: 0.2rem;
            padding-right: 2.25rem;
            gap: 0.45rem;
          }
          .gallery-filter-slide-hint {
            position: absolute;
            right: 0;
            top: 0;
            bottom: 0.2rem;
            width: 2.25rem;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 0.15rem;
            background: linear-gradient(to left, var(--cream-warm) 55%, rgba(252, 251, 246, 0));
            color: var(--plum-deep);
            border: none;
            cursor: pointer;
            z-index: 2;
          }
          .gallery-mobile-swipe-caption {
            display: inline-flex;
            align-items: center;
            gap: 0.2rem;
            font-size: 0.72rem;
            font-weight: 600;
            color: var(--text-muted);
            align-self: flex-end;
            margin-top: -0.2rem;
          }
          .gallery-filter-pills::-webkit-scrollbar {
            display: none;
          }
          .gallery-filter-pill {
            flex: 0 0 auto;
            white-space: nowrap;
            padding: 0.48rem 0.85rem;
            font-size: 0.78rem;
            min-height: 36px;
          }
          .gallery-masonry-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-auto-rows: auto;
            gap: 0.6rem;
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .gallery-tile {
            border-radius: 14px;
            aspect-ratio: 1 / 1;
            min-width: 0;
            max-width: 100%;
          }
          .mobile-featured-tile,
          .gallery-tile:last-child:nth-child(3n + 2) {
            grid-column: span 2 !important;
            aspect-ratio: 16 / 10;
          }
          .gallery-tile-badge {
            display: none;
          }
          .mobile-featured-tile .gallery-tile-badge,
          .gallery-tile:last-child:nth-child(3n + 2) .gallery-tile-badge {
            display: inline-block;
            top: 10px;
            left: 10px;
            font-size: 0.62rem;
            padding: 0.2rem 0.55rem;
          }
          .gallery-tile-expand {
            display: none;
          }
          .gallery-tile-content {
            padding: 0.65rem 0.7rem;
          }
          .mobile-featured-tile .gallery-tile-content,
          .gallery-tile:last-child:nth-child(3n + 2) .gallery-tile-content {
            padding: 0.85rem 1rem;
          }
          .gallery-tile-title {
            font-size: 0.8rem;
            line-height: 1.25;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .mobile-featured-tile .gallery-tile-title,
          .gallery-tile:last-child:nth-child(3n + 2) .gallery-tile-title {
            font-size: 0.94rem;
          }
          .gallery-tile-desc {
            display: none;
          }
          .gallery-footer-actions {
            margin-top: 1.5rem;
            gap: 1.25rem;
            width: 100%;
            max-width: 100%;
          }
          .gallery-load-more-btn {
            width: 100%;
            white-space: normal;
            text-align: center;
          }
          .gallery-visit-strip {
            border-radius: 16px;
            padding: 1.15rem;
            width: 100%;
            max-width: 100%;
          }
          .gallery-visit-strip a {
            width: 100%;
            justify-content: center;
          }
        }
        @media (max-width: 360px) {
          .gallery-hero-meta {
            padding: 0.6rem 0.7rem;
            gap: 0.35rem;
          }
          .gallery-hero-stat-val {
            font-size: 0.92rem;
          }
          .gallery-hero-stat-label {
            font-size: 0.58rem;
          }
          .gallery-tile-title {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
