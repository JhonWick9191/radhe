import { useCallback, useRef, useState } from 'react';
import { ABOUT_SLIDER_IMAGES } from '../data/images';
import './ImageSlider.css';

export default function ImageSlider({
  images = ABOUT_SLIDER_IMAGES,
  ariaLabel = 'Vrindavan Seva Image Slider',
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = images.length;

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = images[currentIndex];

  return (
    <div
      className="image-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="image-slider-stage">
        {images.map((item, idx) => (
          <div
            key={item.id}
            className={`image-slider-slide${idx === currentIndex ? ' is-active' : ''}`}
            aria-hidden={idx !== currentIndex}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="image-slider-img"
            />
          </div>
        ))}
      </div>

      <div className="image-slider-bar">
        <p className="image-slider-caption">
          <span className="image-slider-count">
            {currentIndex + 1} / {total}
          </span>
          {currentSlide.caption && <span>{currentSlide.caption}</span>}
        </p>

        <div className="image-slider-controls">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={showPrev}
            aria-label="Previous slider image"
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={showNext}
            aria-label="Next slider image"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
