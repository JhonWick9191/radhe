import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SevaCard from '../components/SevaCard';
import './JoinUsPage.css';

const VOLUNTEER_ROLES = [
  {
    id: 'kitchen-seva',
    label: '01 · Kitchen & Prasad',
    title: 'Morning Kitchen & Cooking Seva',
    description:
      'Help sort grains, chop vegetables, roll rotis, and pack warm satvik prasad plates in our Vrindavan kitchen.',
  },
  {
    id: 'ghat-outreach',
    label: '02 · Ghat & Lane Walk',
    title: 'Serving Sadhus & Elders',
    description:
      'Walk with our weekly volunteer team along Keshi Ghat and old Vrindavan lanes to hand warm meals with care.',
  },
  {
    id: 'vastra-prep',
    label: '03 · Vastra Seva',
    title: 'Clothing Sorting & Distribution',
    description:
      'Organize new shirts and school garments by size and join family visits before festivals and school openings.',
  },
  {
    id: 'festival-help',
    label: '04 · Festival Hands',
    title: 'Braj Utsav & Courtyard Care',
    description:
      'Assist with flower arrangements, clay lamp lighting, courtyard hospitality, and serving pilgrims during festivals.',
  },
];

export default function JoinUsPage() {
  const [volunteer, setVolunteer] = useState({
    fullName: '',
    city: '',
    phone: '',
    email: '',
    sevaArea: 'Kitchen & Prasad Preparation',
    availability: 'Weekends / Visits to Vrindavan',
    note: '',
  });
  const [registered, setRegistered] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setVolunteer((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setRegistered(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Join Our Mission"
        title="Volunteer Hands for Vrindavan Seva"
        description="Shri Thakur Nagri began with a few neighbours and one kitchen. Whether you live in Braj or are visiting Vrindavan for a few days, your hands are always welcome."
      />

      <section className="section-band section-band--warm" aria-labelledby="volunteer-roles-heading">
        <div className="site-container">
          <div className="join-roles-header">
            <span className="section-eyebrow">Ways to Serve</span>
            <h2 id="volunteer-roles-heading">How Volunteers Participate</h2>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="seva-cards-grid">
            {VOLUNTEER_ROLES.map((role) => (
              <SevaCard
                key={role.id}
                label={role.label}
                title={role.title}
                description={role.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--cream" aria-labelledby="volunteer-form-heading">
        <div className="site-container">
          <div className="join-form-card">
            <span className="section-eyebrow">Volunteer Registration</span>
            <h2 id="volunteer-form-heading">Be a Part of Our Seva</h2>
            <div className="section-rule" aria-hidden="true" />

            {registered ? (
              <div className="form-feedback" role="status">
                <p>
                  <strong>Radhe Radhe, {volunteer.fullName || 'Sevak'}.</strong> We have noted your
                  willingness to join <strong>{volunteer.sevaArea}</strong>. Our Vrindavan
                  volunteers will coordinate timings with you shortly.
                </p>
                <div className="join-reset-wrap">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => setRegistered(false)}
                  >
                    Update Details
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid form-grid--two" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="vol-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="vol-name"
                    name="fullName"
                    type="text"
                    required
                    value={volunteer.fullName}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your full name"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="vol-city" className="form-label">
                    City / Town
                  </label>
                  <input
                    id="vol-city"
                    name="city"
                    type="text"
                    required
                    value={volunteer.city}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., Vrindavan, Mathura, Delhi"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="vol-phone" className="form-label">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="vol-phone"
                    name="phone"
                    type="tel"
                    required
                    value={volunteer.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 ..."
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="vol-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="vol-email"
                    name="email"
                    type="email"
                    value={volunteer.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="vol-area" className="form-label">
                    Preferred Seva Area
                  </label>
                  <select
                    id="vol-area"
                    name="sevaArea"
                    value={volunteer.sevaArea}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Kitchen & Prasad Preparation">
                      Kitchen &amp; Prasad Preparation
                    </option>
                    <option value="Ghat & Lane Distribution">Ghat &amp; Lane Distribution</option>
                    <option value="Vastra Seva & Children Support">
                      Vastra Seva &amp; Children Support
                    </option>
                    <option value="Elder Care & Gau Seva">Elder Care &amp; Gau Seva</option>
                    <option value="Festival Seva">Festival Seva</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="vol-availability" className="form-label">
                    Availability
                  </label>
                  <select
                    id="vol-availability"
                    name="availability"
                    value={volunteer.availability}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Weekly in Vrindavan">Weekly in Vrindavan</option>
                    <option value="Weekends / Visits to Vrindavan">
                      Weekends / Visits to Vrindavan
                    </option>
                    <option value="Festival Days">Festival Days</option>
                    <option value="Remote / Supply Support">Remote / Supply Support</option>
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="vol-note" className="form-label">
                    Any Note or Dates of Visit
                  </label>
                  <textarea
                    id="vol-note"
                    name="note"
                    value={volunteer.note}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Let us know when you plan to be in Vrindavan or how you would like to help..."
                  />
                </div>

                <div className="form-field form-field--full">
                  <button type="submit" className="btn btn--primary">
                    Register as Seva Volunteer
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
