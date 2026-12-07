import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const OFFICIAL_SERVICES = [
  'Website Design & Development',
  'E-commerce Website Development',
  'Mobile App Development',
  'Social Media Management',
  'Graphic Design & Branding',
];

export default function ContactForm({ darkTheme = false }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(OFFICIAL_SERVICES[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Please fill in your name, email or WhatsApp number, and project details.');
      return;
    }
    setError('');
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedInfo({ name: name.trim(), contact: contact.trim(), service });
      setName('');
      setContact('');
      setService(OFFICIAL_SERVICES[0]);
      setMessage('');
    }, 600);
  };

  const inputClass = `form-control py-3 px-3 rounded-3 ${
    darkTheme ? 'bg-dark text-white border-secondary' : 'bg-white text-dark border'
  }`;

  return (
    <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="contact-name" className={`form-label fw-semibold small ${darkTheme ? 'text-white' : 'text-dark'}`}>
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          className={inputClass}
          placeholder="e.g. Ahmed Raza"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-info" className={`form-label fw-semibold small ${darkTheme ? 'text-white' : 'text-dark'}`}>
          Email or WhatsApp Number
        </label>
        <input
          id="contact-info"
          type="text"
          className={inputClass}
          placeholder="e.g. name@company.com or +92 300 1234567"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-service" className={`form-label fw-semibold small ${darkTheme ? 'text-white' : 'text-dark'}`}>
          Service Needed
        </label>
        <select
          id="contact-service"
          className={`form-select py-3 px-3 rounded-3 ${
            darkTheme ? 'bg-dark text-white border-secondary' : 'bg-white text-dark border'
          }`}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {OFFICIAL_SERVICES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className={`form-label fw-semibold small ${darkTheme ? 'text-white' : 'text-dark'}`}>
          Project Details
        </label>
        <textarea
          id="contact-message"
          className={inputClass}
          placeholder="Tell us about your business goals, timeline, and what you need built..."
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>

      {error && (
        <div className="alert alert-danger mb-0 py-2 px-3 small" role="alert">
          {error}
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="sitely-btn-primary w-100 py-3"
        >
          <span>{submitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
          <ArrowUpRight size={18} className="btn-arrow" />
        </button>
      </div>

      {submittedInfo && (
        <div className="mt-2 p-3 rounded-3 border bg-light text-dark">
          <div className="d-flex align-items-start gap-2">
            <CheckCircle2 size={20} color="#F06449" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div className="small">
              <strong className="d-block mb-1">Inquiry Received!</strong>
              Thank you, {submittedInfo.name}. We have noted your interest in{' '}
              <strong>{submittedInfo.service}</strong> and will reach out via{' '}
              <strong>{submittedInfo.contact}</strong>.
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
