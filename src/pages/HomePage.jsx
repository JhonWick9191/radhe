import Button from '../components/Button';
import HeroCarousel from '../components/HeroCarousel';
import ImageSlider from '../components/ImageSlider';
import JoinCtaSection from '../components/JoinCtaSection';
import SevaCard from '../components/SevaCard';
import SevaGallery from '../components/SevaGallery';
import {
  EVENT_FEATURE_IMAGE,
  TRUST_INTRO_IMAGE,
} from '../data/images';
import {
  EVENTS_SECTION_CONTENT,
  TRUST_INTRO_CONTENT,
  WHAT_WE_DO_CONTENT,
  WHAT_YOUR_SEVA_DOES_CONTENT,
} from '../data/siteContent';
import './HomePage.css';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      {/* Section 6: What We Do - Seva (Two-column layout: Content Left, Auto Slider Right) */}
      <section className="section-band section-band--warm" aria-labelledby="what-we-do-heading">
        <div className="site-container">
          <div className="what-we-do-split">
            <div className="what-we-do-intro">
              <span className="section-eyebrow">Vrindavan Seva</span>
              <h2 id="what-we-do-heading">{WHAT_WE_DO_CONTENT.title}</h2>
              <div className="section-rule" aria-hidden="true" />
              <div className="readable-prose what-we-do-paragraphs">
                {WHAT_WE_DO_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="what-we-do-slider">
              <img
                src="https://pub-a6172406c2584d22816331e795468127.r2.dev/blogs/WhatsApp%20Image%202026-12-16%20at%209.15.40%20PM.jpeg"
                alt="Lamps lit at dusk in the Vrindavan seva courtyard"
                width={900}
                height={680}
                loading="lazy"
                className="what-we-do-img"
              />
            </div>
          </div>

          <div className="seva-cards-grid">
            {WHAT_WE_DO_CONTENT.cards.map((card) => (
              <SevaCard
                key={card.id}
                label={card.label}
                title={card.title}
                description={card.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Seva Image Gallery (24 images) */}
      <SevaGallery />

      {/* Section 8: About / Trust Introduction + Image Slider */}
      <section className="section-band section-band--cream" aria-labelledby="trust-intro-heading">
        <div className="site-container">
          <div className="trust-intro-grid">
            <div className="trust-intro-copy">
              <span className="section-eyebrow">Our Trust in Vrindavan</span>
              <h2 id="trust-intro-heading">{TRUST_INTRO_CONTENT.title}</h2>
              <div className="section-rule" aria-hidden="true" />
              <div className="readable-prose">
                {TRUST_INTRO_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="trust-intro-action">
                <Button to="/about" variant="secondary">
                  Read Our Story
                </Button>
              </div>
            </div>

            <div className="trust-intro-media">
              <img
                src={TRUST_INTRO_IMAGE.src}
                alt={TRUST_INTRO_IMAGE.alt}
                width={TRUST_INTRO_IMAGE.width}
                height={TRUST_INTRO_IMAGE.height}
                loading="lazy"
                className="trust-intro-img"
              />
            </div>
          </div>

          <div className="trust-slider-block">
            <div className="trust-slider-header">
              <h3 className="trust-slider-heading">Scenes From Our Daily Seva</h3>
            </div>
            <ImageSlider />
          </div>
        </div>
      </section>

      {/* Section 9: Events & Celebrations */}
      <section className="section-band section-band--white" aria-labelledby="events-section-heading">
        <div className="site-container">
          <div className="events-feature-grid">
            <div className="events-feature-media">
              <img
                src={EVENT_FEATURE_IMAGE.src}
                alt={EVENT_FEATURE_IMAGE.alt}
                width={EVENT_FEATURE_IMAGE.width}
                height={EVENT_FEATURE_IMAGE.height}
                loading="lazy"
                className="events-feature-img"
              />
            </div>

            <div className="events-feature-copy">
              <span className="section-eyebrow">Braj Utsav &amp; Gatherings</span>
              <h2 id="events-section-heading">{EVENTS_SECTION_CONTENT.title}</h2>
              <div className="section-rule" aria-hidden="true" />
              <div className="readable-prose">
                {EVENTS_SECTION_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <div className="events-feature-action">
                <Button to={EVENTS_SECTION_CONTENT.buttonPath} variant="primary">
                  {EVENTS_SECTION_CONTENT.buttonLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: What Your Seva Does */}
      <section className="section-band section-band--warm" aria-labelledby="seva-impact-heading">
        <div className="site-container">
          <div className="impact-header">
            <span className="section-eyebrow">Meaningful Kindness</span>
            <h2 id="seva-impact-heading">{WHAT_YOUR_SEVA_DOES_CONTENT.title}</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="readable-prose">{WHAT_YOUR_SEVA_DOES_CONTENT.intro}</p>
          </div>

          <div className="seva-cards-grid">
            {WHAT_YOUR_SEVA_DOES_CONTENT.cards.map((card) => (
              <SevaCard
                key={card.id}
                label={card.label}
                title={card.title}
                description={card.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Join Us / Contact CTA */}
      <JoinCtaSection />
    </>
  );
}
