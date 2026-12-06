import { useState } from 'react';

export default function ContactForm({ darkTheme = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and project details.');
      return;
    }
    setError('');
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedInfo({ name: name.trim(), email: email.trim() });
      setName('');
      setEmail('');
      setMessage('');
    }, 800);
  };

  return (
    <form className="sitely-contact-form d-flex flex-column gap-7" onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          className={`form-control border-bottom ${darkTheme ? 'border-white text-white' : 'border-dark'}`}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <input
          type="email"
          className={`form-control border-bottom ${darkTheme ? 'border-white text-white' : 'border-dark'}`}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <textarea
          className={`form-control border-bottom ${darkTheme ? 'border-white text-white' : 'border-dark'}`}
          placeholder="Tell us about your project"
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>

      {error && (
        <div className="alert alert-danger mb-0 py-2 px-3 fs-4" role="alert">
          {error}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="btn w-100 justify-content-center"
        >
          <span className="btn-text">
            {submitting ? 'Sending message...' : 'Submit message'}
          </span>
          <iconify-icon
            icon="lucide:arrow-up-right"
            className="btn-icon bg-white text-dark round-52 rounded-circle hstack justify-content-center fs-7 shadow-sm"
          ></iconify-icon>
        </button>
      </div>

      {submittedInfo && (
        <div className="form-feedback-alert success mt-2 p-4 rounded-3 border bg-white">
          <div className="d-flex align-items-start gap-3">
            <iconify-icon
              icon="lucide:check-circle"
              className="fs-7 text-primary flex-shrink-0 mt-1"
            ></iconify-icon>
            <div>
              <h5 className="mb-1 fw-bold text-dark">Message Received!</h5>
              <p className="mb-2 text-dark opacity-85">
                Thank you, {submittedInfo.name}! Your inquiry has been logged. Our engineering and
                design team will review your requirements and respond at{' '}
                <strong>{submittedInfo.email}</strong> promptly.
              </p>
              <p className="mb-0 fs-3 text-muted">
                Direct contact:{' '}
                <a href="mailto:sitelydigitalstudio@gmail.com" className="text-primary fw-bold">
                  sitelydigitalstudio@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
