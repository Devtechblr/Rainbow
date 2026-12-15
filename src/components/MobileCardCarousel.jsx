import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * MobileCardCarousel
 * Renders children in their normal desktop grid/flex layout on >= 768px,
 * and converts them into a horizontal touch-swipe carousel with pagination
 * dots, prev/next arrows, and slide counter on mobile (< 768px).
 */
export const MobileCardCarousel = ({
  children,
  className = '',
  label = 'Card carousel',
  theme = 'light'
}) => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const items = React.Children.toArray(children);
  const total = items.length;

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(trackCenter - childCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

  const scrollToSlide = (idx) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(total - 1, idx));
    if (!track || !track.children[clamped]) return;
    const child = track.children[clamped];
    const targetLeft = child.offsetLeft - (track.clientWidth - child.clientWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  if (total === 0) return null;

  return (
    <div className={`mobile-carousel-wrapper ${theme === 'dark' ? 'is-dark' : ''}`}>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={`mobile-carousel-track ${className}`}
        role="region"
        aria-label={label}
      >
        {children}
      </div>

      {total > 1 && (
        <div className="mobile-carousel-controls">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="mobile-carousel-arrow"
            aria-label={`Previous item in ${label}`}
          >
            <ChevronLeft size={15} />
          </button>

          <div className="mobile-carousel-dots" role="tablist" aria-label={`${label} slides`}>
            {items.map((_, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-current={isActive ? 'true' : undefined}
                  aria-label={`Go to slide ${idx + 1} of ${total}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`mobile-carousel-dot ${isActive ? 'is-active' : ''}`}
                />
              );
            })}
          </div>

          <span className="mobile-carousel-counter" aria-live="polite">
            {activeIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === total - 1}
            className="mobile-carousel-arrow"
            aria-label={`Next item in ${label}`}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileCardCarousel;
