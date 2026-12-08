import Button from '../components/Button';
import JoinCtaSection from '../components/JoinCtaSection';
import PageHeader from '../components/PageHeader';
import SevaCard from '../components/SevaCard';
import SevaGallery from '../components/SevaGallery';
import { SEVA_DETAIL_IMAGES } from '../data/images';
import { WHAT_YOUR_SEVA_DOES_CONTENT } from '../data/siteContent';
import './SevaPage.css';

const SEVA_PILLARS = [
  {
    id: 'food',
    eyebrow: '01 · Annadan Seva',
    title: 'Warm Prasad Along Lanes & Ghats',
    description:
      'Every week our kitchen prepares simple, wholesome satvik meals — fresh rotis, dal, seasonal vegetables, and sweet prasad. Volunteers walk along the Yamuna ghats and inner lanes of Vrindavan to serve sadhus, elderly residents, and daily-wage families.',
    detail: 'Schedule: Weekly prasad walks & daily morning kitchen support.',
    image: SEVA_DETAIL_IMAGES.food,
  },
  {
    id: 'clothes',
    eyebrow: '02 · Vastra Seva',
    title: 'New Shirts & Clothes Before School and Festivals',
    description:
      'We believe children deserve to step into school and festive courtyards wearing clean, new garments chosen for their comfort. Before summer terms, winter evenings, and Braj festivals, we distribute stitched shirts, dresses, and warm shawls.',
    detail: 'Focus: School-going children, elderly widows, and local families.',
    image: SEVA_DETAIL_IMAGES.clothes,
  },
  {
    id: 'care',
    eyebrow: '03 · Karuna & Gau Seva',
    title: 'Sitting With Elders & Caring for Braj Animals',
    description:
      'Many elders in Vrindavan live alone without family nearby. Our volunteers visit them with dry rations, medicines, and unhurried companionship. Each morning also begins with feeding green fodder and clean water to cows across Braj.',
    detail: 'Reach: Door-to-door elder visits & morning Gau Seva.',
    image: SEVA_DETAIL_IMAGES.care,
  },
  {
    id: 'festivals',
    eyebrow: '04 · Braj Festival Seva',
    title: 'Keeping Sacred Gatherings Centered on Service',
    description:
      'During Janmashtami, Kartik Deepdan, Sharad Purnima, and Govardhan Annakut, our courtyard becomes a shared kitchen where devotees cook together and serve every guest without distinction or fee.',
    detail: 'Open to all visiting pilgrims and Vrindavan neighbours.',
    image: SEVA_DETAIL_IMAGES.festivals,
  },
];

export default function SevaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Seva Initiatives"
        title="Serving Vrindavan With Food, Clothing, Care & Devotion"
        description="Every initiative at Shri Thakur Nagri Trust begins with personal human presence — placing warmth and dignity directly into someone's hands."
      />

      <section className="section-band section-band--warm" aria-labelledby="seva-pillars-heading">
        <div className="site-container">
          <h2 id="seva-pillars-heading" className="sr-only">
            Core Seva Programs
          </h2>

          <div className="seva-pillars-list">
            {SEVA_PILLARS.map((pillar, index) => (
              <article
                key={pillar.id}
                className={`seva-pillar-row${index % 2 === 1 ? ' is-reversed' : ''}`}
              >
                <div className="seva-pillar-media">
                  <img
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    width={pillar.image.width}
                    height={pillar.image.height}
                    loading="lazy"
                    className="seva-pillar-img"
                  />
                </div>
                <div className="seva-pillar-copy">
                  <span className="section-eyebrow">{pillar.eyebrow}</span>
                  <h3>{pillar.title}</h3>
                  <div className="section-rule" aria-hidden="true" />
                  <p className="readable-prose">{pillar.description}</p>
                  <p className="seva-pillar-detail">{pillar.detail}</p>
                  <div className="seva-pillar-actions">
                    <Button to="/support-seva" variant="primary" size="sm">
                      Support This Seva
                    </Button>
                    <Button to="/join-us" variant="secondary" size="sm">
                      Volunteer
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--cream" aria-labelledby="seva-page-impact-heading">
        <div className="site-container">
          <div className="seva-page-impact-header">
            <span className="section-eyebrow">Meaningful Kindness</span>
            <h2 id="seva-page-impact-heading">{WHAT_YOUR_SEVA_DOES_CONTENT.title}</h2>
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

      <SevaGallery />

      <JoinCtaSection />
    </>
  );
}
