import { useMemo, useState } from 'react';
import Button from '../components/Button';
import JoinCtaSection from '../components/JoinCtaSection';
import PageHeader from '../components/PageHeader';
import { EVENTS_LIST } from '../data/eventsData';
import './EventsPage.css';

const EVENT_CATEGORIES = ['All', 'Weekly Seva', 'Major Festival', 'Sacred Season', 'Seasonal Seva', 'Sacred Night'];

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return EVENTS_LIST;
    return EVENTS_LIST.filter((event) => event.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <PageHeader
        eyebrow="Braj Utsav & Gatherings"
        title="Events & Celebrations in Vrindavan"
        description="In Braj, the year turns with the festivals. Every gathering begins before dawn with cooking, cleaning, and serving prasad — open to all visitors with love and no fee."
      />

      <section className="section-band section-band--warm" aria-labelledby="events-calendar-heading">
        <div className="site-container">
          <div className="events-top-bar">
            <div>
              <h2 id="events-calendar-heading">Upcoming &amp; Annual Seva Gatherings</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>

            <div className="events-filter-group" role="group" aria-label="Filter events by category">
              {EVENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`btn btn--sm ${
                    selectedCategory === category ? 'btn--primary' : 'btn--secondary'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="events-grid">
            {filteredEvents.map((item) => (
              <article key={item.id} className="event-card">
                <div className="event-card-media">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="800"
                    height="480"
                    loading="lazy"
                    className="event-card-img"
                  />
                </div>
                <div className="event-card-body">
                  <div className="event-card-meta">
                    <span className="event-card-category">{item.category}</span>
                    <span className="event-card-timing">{item.timing}</span>
                  </div>
                  <h3 className="event-card-title">{item.title}</h3>
                  <p className="event-card-location">{item.location}</p>
                  <p className="event-card-desc">{item.description}</p>
                  <p className="event-card-join-note">
                    <strong>How to join:</strong> {item.howToJoin}
                  </p>
                  <div className="event-card-actions">
                    <Button to="/join-us" variant="primary" size="sm">
                      Join This Event
                    </Button>
                    <Button to="/contact" variant="secondary" size="sm">
                      Ask for Timings
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}
