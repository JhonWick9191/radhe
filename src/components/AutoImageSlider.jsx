import { useEffect, useState } from 'react';
import { WHAT_WE_DO_SLIDER_IMAGES } from '../data/images';
import './AutoImageSlider.css';

const AUTO_SLIDE_INTERVAL_MS = 3600;

export default function AutoImageSlider({ images = WHAT_WE_DO_SLIDER_IMAGES }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;

  useEffect(() => {
    if (total <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [total]);

  return (
    <div className="auto-slider" aria-label="Vrindavan Seva Photo Showcase">
      {images.map((item, idx) => (
        <div
          key={item.id}
          className={`auto-slider-slide${idx === activeIndex ? ' is-active' : ''}`}
          aria-hidden={idx !== activeIndex}
        >
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            className="auto-slider-img"
          />
        </div>
      ))}
    </div>
  );
}
