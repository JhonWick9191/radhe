import { GALLERY_IMAGES } from '../data/images';
import './SevaGallery.css';

export default function SevaGallery({
  eyebrow = 'Moments of Seva in Braj',
  title = 'Glimpses of Seva in Vrindavan',
  subtitle = 'Across lanes, courtyards, and Yamuna ghats — everyday moments of sharing prasad, clothing, and care.',
  images = GALLERY_IMAGES,
}) {
  return (
    <section className="section-band section-band--white" aria-labelledby="seva-gallery-heading">
      <div className="site-container">
        <div className="gallery-header">
          {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
          <h2 id="seva-gallery-heading">{title}</h2>
          <div className="section-rule" aria-hidden="true" />
          <p className="readable-prose">{subtitle}</p>
        </div>

        <div className="seva-gallery-grid">
          {images.map((item) => (
            <figure key={item.id} className={`gallery-item gallery-item--${item.layout}`}>
              <div className="gallery-frame">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="gallery-img"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
