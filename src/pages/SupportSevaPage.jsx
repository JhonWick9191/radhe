import { useState } from 'react';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import SevaCard from '../components/SevaCard';
import { WHAT_YOUR_SEVA_DOES_CONTENT } from '../data/siteContent';
import './SupportSevaPage.css';

const SEVA_OFFERINGS = [
  { id: 'plates-11', label: '11 Full Prasad Plates', detail: 'Hot satvik meal served to sadhus & elders' },
  { id: 'shirt-child', label: 'New Shirt & Garment Seva', detail: 'Fresh school or festival clothing for children' },
  { id: 'gau-fodder', label: 'Morning Gau Seva Fodder', detail: 'Fresh green fodder & water for Braj cows' },
  { id: 'ration-family', label: 'Elder Monthly Ration Kit', detail: 'Flour, lentils, oil & essentials for one elder' },
];

export default function SupportSevaPage() {
  const [selectedOffering, setSelectedOffering] = useState(SEVA_OFFERINGS[0].label);
  const [supporterName, setSupporterName] = useState('');
  const [supporterContact, setSupporterContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Support Seva"
        title="Share Warmth & Blessings Across Vrindavan"
        description="Every act of support — whether grains, fresh clothes, or funding a day’s kitchen — goes directly into serving sadhus, elders, children, and cows of Braj."
      />

      <section className="section-band section-band--warm" aria-labelledby="support-impact-heading">
        <div className="site-container">
          <div className="support-header">
            <span className="section-eyebrow">Direct Impact</span>
            <h2 id="support-impact-heading">{WHAT_YOUR_SEVA_DOES_CONTENT.title}</h2>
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

      <section className="section-band section-band--cream" aria-labelledby="pledge-seva-heading">
        <div className="site-container">
          <div className="support-pledge-box">
            <span className="section-eyebrow">Seva Sankalp</span>
            <h2 id="pledge-seva-heading">Choose a Seva to Support</h2>
            <div className="section-rule" aria-hidden="true" />

            <div className="support-options-grid" role="group" aria-label="Select seva offering">
              {SEVA_OFFERINGS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`support-option-btn${
                    selectedOffering === option.label ? ' is-selected' : ''
                  }`}
                  onClick={() => setSelectedOffering(option.label)}
                >
                  <span className="support-option-title">{option.label}</span>
                  <span className="support-option-detail">{option.detail}</span>
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="form-feedback" role="status">
                <p>
                  <strong>Radhe Radhe, {supporterName}.</strong> Thank you for choosing to support{' '}
                  <strong>{selectedOffering}</strong>. Our Trust volunteers will share official
                  Trust receipt and seva coordination details with you shortly.
                </p>
                <div className="support-reset-wrap">
                  <Button to="/contact" variant="secondary" size="sm">
                    Contact Trust Office
                  </Button>
                </div>
              </div>
            ) : (
              <form className="form-grid form-grid--two support-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="support-name" className="form-label">
                    Your Name / Family Name
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    required
                    value={supporterName}
                    onChange={(e) => setSupporterName(e.target.value)}
                    className="form-input"
                    placeholder="Name for seva sankalp"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="support-contact" className="form-label">
                    Phone or Email
                  </label>
                  <input
                    id="support-contact"
                    type="text"
                    required
                    value={supporterContact}
                    onChange={(e) => setSupporterContact(e.target.value)}
                    className="form-input"
                    placeholder="Phone number or email address"
                  />
                </div>

                <div className="form-field form-field--full">
                  <button type="submit" className="btn btn--primary">
                    Request Seva Coordination for {selectedOffering}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
