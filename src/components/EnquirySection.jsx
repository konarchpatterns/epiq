import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  LayoutGrid,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { SERVICES } from '../data/landingData';
import ScrollReveal from './ScrollReveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export default function EnquirySection({ selectedService, onSelectService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      onSelectService?.(value);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !selectedService || !form.message.trim()) {
      setError('Please fill in all required fields before sending your enquiry.');
      return;
    }
    setSubmitted(true);
    setError('');
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    onSelectService?.('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="enquiry section-padding">
      <div className="container">
        <ScrollReveal variant="zoom-in" delay={0}>
          <div className="enquiry__banner">
            <ScrollReveal variant="fade-left" delay={80}>
              <div className="enquiry__left">
                <span className="enquiry__eyebrow">LET&apos;S CONNECT</span>
                <h2 className="enquiry__title">Let&apos;s Work Together</h2>
                <p className="enquiry__subtitle">
                  Reach out for a consultation — we&apos;d love to help your business grow.
                </p>

                {/* Decorative dashed path with paper plane matching design */}
                <div className="enquiry__plane-art" aria-hidden="true">
                  <svg viewBox="0 0 280 90" fill="none" className="enquiry__plane-svg">
                    <path
                      d="M12 70C65 92 140 85 182 54C208 35 186 10 162 28C144 42 172 68 232 36"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="enquiry__plane-icon">
                    <Send size={22} strokeWidth={1.8} />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-right" delay={140}>
              <div className="enquiry__card">
            <h3 className="enquiry__card-title">Send an Enquiry</h3>

            {submitted ? (
              <div className="enquiry__success" role="status">
                <div className="enquiry__success-icon">
                  <CheckCircle2 size={38} strokeWidth={2} />
                </div>
                <h4>Thank you, {form.name}!</h4>
                <p>
                  We have received your enquiry for <strong>{selectedService}</strong>. Our Rajkot team
                  will reach out to you shortly at <strong>{form.phone}</strong>.
                </p>
                <button type="button" className="btn btn--primary" onClick={handleReset}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form className="enquiry__form" onSubmit={handleSubmit} noValidate>
                <div className="enquiry__row">
                  <label className="enquiry__field">
                    <User size={16} className="enquiry__field-icon" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name *"
                      aria-label="Your Name"
                      required
                    />
                  </label>

                  <label className="enquiry__field">
                    <Mail size={16} className="enquiry__field-icon" />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address *"
                      aria-label="Email Address"
                      required
                    />
                  </label>
                </div>

                <div className="enquiry__row">
                  <label className="enquiry__field">
                    <Phone size={16} className="enquiry__field-icon" />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone *"
                      aria-label="Phone"
                      required
                    />
                  </label>

                  <label className="enquiry__field enquiry__field--select">
                    <LayoutGrid size={16} className="enquiry__field-icon" />
                    <select
                      name="service"
                      value={selectedService}
                      onChange={handleChange}
                      aria-label="Select a Service"
                      className={!selectedService ? 'is-placeholder' : ''}
                      required
                    >
                      <option value="">Select a Service *</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Insurance (All Types)">Insurance (All Types)</option>
                    </select>
                    <ChevronDown size={16} className="enquiry__select-chevron" />
                  </label>
                </div>

                <label className="enquiry__field enquiry__field--textarea">
                  <MessageSquare size={16} className="enquiry__field-icon enquiry__field-icon--top" />
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message *"
                    aria-label="Your Message"
                    required
                  />
                </label>

                {error && <p className="enquiry__error">{error}</p>}

                <button type="submit" className="enquiry__submit">
                  <span>Send Enquiry</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </button>
              </form>
            )}
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
