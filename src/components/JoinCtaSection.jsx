import { JOIN_CTA_CONTENT } from '../data/siteContent';
import Button from './Button';
import './JoinCtaSection.css';

export default function JoinCtaSection() {
  return (
    <section className="section-band section-band--cream join-cta-section" aria-labelledby="join-cta-heading">
      <div className="site-container">
        <div className="join-cta-box">
          <div className="join-cta-copy">
            <span className="section-eyebrow">Serving Together in Braj</span>
            <h2 id="join-cta-heading">{JOIN_CTA_CONTENT.title}</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="readable-prose">{JOIN_CTA_CONTENT.description}</p>
          </div>
          <div className="join-cta-actions">
            <Button to={JOIN_CTA_CONTENT.joinPath} variant="primary">
              {JOIN_CTA_CONTENT.joinLabel}
            </Button>
            <Button to={JOIN_CTA_CONTENT.talkPath} variant="secondary">
              {JOIN_CTA_CONTENT.talkLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
