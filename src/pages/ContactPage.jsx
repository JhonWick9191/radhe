import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { SITE_INFO } from '../data/siteContent';
import './ContactPage.css';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'General Seva Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Talk To Us"
        title="Contact Shri Thakur Nagri Trust, Vrindavan"
        description="Whether you are visiting Vrindavan and wish to join a prasad seva, offer dry rations, or ask for family assistance, our doors are open."
      />

      <section className="section-band section-band--warm" aria-labelledby="contact-details-heading">
        <div className="site-container contact-grid">
          <aside className="contact-info-panel">
            <span className="section-eyebrow">Seva Kendra</span>
            <h2 id="contact-details-heading">Visit Us in Vrindavan</h2>
            <div className="section-rule" aria-hidden="true" />

            <dl className="contact-dl">
              <div className="contact-dl-item">
                <dt>Address</dt>
                <dd>{SITE_INFO.address}</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Phone</dt>
               <dd> +91 9212289833 </dd>
              <dd> +91 9311264203</dd>
              </div>
              <div className="contact-dl-item">
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </dd>
              </div>
              <div className="contact-dl-item">
                <dt>Hours</dt>
                <dd>{SITE_INFO.timings}</dd>
              </div>
            </dl>

            <div className="contact-note-box">
              <p>
                Visiting devotees are welcome to stop by our kitchen courtyard during morning and
                evening hours. Please let us know ahead if your family would like to serve prasad
                or join a Braj festival gathering.
              </p>
            </div>
          </aside>

          <div className="contact-form-panel">
            <span className="section-eyebrow">Send a Message</span>
            <h2>Write to Our Seva Volunteers</h2>
            <div className="section-rule" aria-hidden="true" />

            {submitted ? (
              <div className="form-feedback" role="status">
                <p>
                  <strong>Radhe Radhe, {formState.name || 'Friend'}.</strong> Thank you for writing
                  to Shri Thakur Nagri Trust. A volunteer in Vrindavan will reach out to you soon.
                </p>
                <div className="contact-reset-wrap">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        email: '',
                        topic: 'General Seva Inquiry',
                        message: '',
                      });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid form-grid--two" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Your name"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+91 ..."
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    How Can We Help?
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formState.topic}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="General Seva Inquiry">General Seva Inquiry</option>
                    <option value="Prasad / Food Seva">Prasad / Food Seva</option>
                    <option value="Clothing / Vastra Seva">Clothing / Vastra Seva</option>
                    <option value="Visiting Vrindavan Festival">Visiting Vrindavan Festival</option>
                    <option value="Family Assistance Request">Family Assistance Request</option>
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message" className="form-label">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={formState.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Share how you would like to connect with Shri Thakur Nagri Trust..."
                  />
                </div>

                <div className="form-field form-field--full">
                  <button type="submit" className="btn btn--primary">
                    Send Message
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
