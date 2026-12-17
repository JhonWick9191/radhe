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

  const visibleSlides = [
    images[currentIndex],
    images[(currentIndex + 1) % total],
  ];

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
        {visibleSlides.map((item, idx) => (
          <figure
            key={`${item.id}-${idx}`}
            className={`image-slider-card${idx === 1 ? ' image-slider-card--second' : ''}`}
          >
            <div className="image-slider-media">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="image-slider-img"
              />
            </div>
            {item.caption && (
              <figcaption className="image-slider-card-caption">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div className="image-slider-bar">
        <div className="image-slider-controls">
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={showPrev}
            aria-label="Previous slider image"
          >
            &lt;
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={showNext}
            aria-label="Next slider image"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
