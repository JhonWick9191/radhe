import Button from '../components/Button';
import ImageSlider from '../components/ImageSlider';
import JoinCtaSection from '../components/JoinCtaSection';
import PageHeader from '../components/PageHeader';
import SevaCard from '../components/SevaCard';
import { TRUST_INTRO_IMAGE } from '../data/images';
import { TRUST_INTRO_CONTENT, WHAT_WE_DO_CONTENT } from '../data/siteContent';
import './AboutPage.css';

const GUIDING_VALUES = [
  {
    id: 'value-humility',
    label: '01 · Humility',
    title: 'Families Serving Together',
    description:
      'We are neighbours and families of Vrindavan rather than a distant institution. Every meal is cooked and served with personal warmth.',
  },
  {
    id: 'value-dignity',
    label: '02 · Dignity',
    title: 'Respect in Every Interaction',
    description:
      'Whether offering prasad to a sadhu or new school clothes to a child, we give with both hands and quiet respect.',
  },
  {
    id: 'value-tradition',
    label: '03 · Heritage',
    title: 'Living Braj Culture',
    description:
      'Our festivals, cow feeding, and dusk lamps follow the gentle rhythms our elders practiced in Vrindavan for generations.',
  },
  {
    id: 'value-openness',
    label: '04 · Openness',
    title: 'An Open Door for Every Visitor',
    description:
      'Pilgrims and travellers visiting Braj are always welcome to join our kitchen and courtyard seva with zero fees.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Shri Thakur Nagri Trust"
        title="Building Blessed Homes & Better Lives in Vrindavan"
        description="A community trust rooted in the lanes of Braj, serving food, clothing, elder care, and festival hospitality in the name of Shri Radha Krishna."
      />

      <section className="section-band section-band--warm" aria-labelledby="about-origin-heading">
        <div className="site-container about-split">
          <div className="about-copy">
            <span className="section-eyebrow">Our Beginning</span>
            <h2 id="about-origin-heading">{TRUST_INTRO_CONTENT.title}</h2>
            <div className="section-rule" aria-hidden="true" />
            <div className="readable-prose">
              {WHAT_WE_DO_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {TRUST_INTRO_CONTENT.paragraphs.map((p, idx) => (
                <p key={`intro-${idx}`}>{p}</p>
              ))}
            </div>
            <div className="about-actions">
              <Button to="/seva" variant="primary">
                Explore Our Seva
              </Button>
              <Button to="/join-us" variant="secondary">
                Volunteer With Us
              </Button>
            </div>
          </div>

          <div className="about-media">
            <img
              src={TRUST_INTRO_IMAGE.src}
              alt={TRUST_INTRO_IMAGE.alt}
              width={TRUST_INTRO_IMAGE.width}
              height={TRUST_INTRO_IMAGE.height}
              loading="lazy"
              className="about-img"
            />
          </div>
        </div>
      </section>

      <section className="section-band section-band--white" aria-labelledby="about-values-heading">
        <div className="site-container">
          <div className="about-values-header">
            <span className="section-eyebrow">What Guides Us</span>
            <h2 id="about-values-heading">Our Approach to Seva</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="seva-cards-grid">
            {GUIDING_VALUES.map((item) => (
              <SevaCard
                key={item.id}
                label={item.label}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--cream" aria-labelledby="about-slider-heading">
        <div className="site-container">
          <div className="about-slider-header">
            <span className="section-eyebrow">Life in Vrindavan</span>
            <h2 id="about-slider-heading">Walk With Our Volunteers</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>
          <ImageSlider />
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}
