import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/images';
import './HeroCarousel.css';

const AUTO_ADVANCE_MS = 6000;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="hero-section"
      aria-label="Shri Thakur Nagri Trust Vrindavan Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide${index === activeIndex ? ' is-active' : ''}`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="hero-slide-img"
            />
          </div>
        ))}
        <div className="hero-scrim" />
      </div>

      <button
        type="button"
        className="hero-nav-btn hero-nav-btn--prev"
        onClick={goToPrev}
        aria-label="Previous slide"
      >
        &lt;
      </button>
      <button
        type="button"
        className="hero-nav-btn hero-nav-btn--next"
        onClick={goToNext}
        aria-label="Next slide"
      >
        &gt;
      </button>

      <div className="site-container hero-content-wrap">
        <div className="hero-content">
          <h1 className="hero-heading">{activeSlide.headline}</h1>
          <p className="hero-description">{activeSlide.description}</p>
        </div>

        <div className="hero-indicators" aria-hidden="true">
          {HERO_SLIDES.map((slide, index) => (
            <span
              key={slide.id}
              className={`hero-indicator${index === activeIndex ? ' is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
