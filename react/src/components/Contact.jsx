import { useState } from 'react';
import useReveal from '../hooks/useReveal';

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', inquiry: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields.' });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setStatus({
        type: 'success',
        msg: `Thank you, ${form.name}! Your message has been received. We'll get back to you at ${form.email} within 24 hours.`,
      });
      setForm({ name: '', email: '', phone: '', inquiry: '', message: '' });
      setSubmitting(false);
      setTimeout(() => setStatus(null), 8000);
    }, 1500);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">Get in Touch</p>
          <h2 className="section__title">Contact Us</h2>
        </div>
        <div className="contact__grid reveal" ref={ref}>
          <div className="contact__info">
            <div className="contact__item">
              <div className="contact__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </div>
              <div>
                <h4>Visit Us</h4>
                <p>123 Knowledge Avenue, Education District<br />Bangalore, Karnataka 560001</p>
              </div>
            </div>
            <div className="contact__item">
              <div className="contact__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </div>
              <div>
                <h4>Call Us</h4>
                <p>+91 80 1234 5678<br />+91 98765 43210</p>
              </div>
            </div>
            <div className="contact__item">
              <div className="contact__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              </div>
              <div>
                <h4>Email Us</h4>
                <p>admissions@adhyapanakalpavriksha.edu.in<br />info@adhyapanakalpavriksha.edu.in</p>
              </div>
            </div>
            <div className="contact__item">
              <div className="contact__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              </div>
              <div>
                <h4>Office Hours</h4>
                <p>Monday – Friday: 8:00 AM – 5:00 PM<br />Saturday: 9:00 AM – 1:00 PM</p>
              </div>
            </div>
          </div>
          <div className="contact__form-wrapper">
            <form className="contact__form" onSubmit={handleSubmit}>
              <h3>Send Us a Message</h3>
              {status && (
                <div className={`form-message form-message--${status.type}`}>
                  {status.msg}
                </div>
              )}
              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" value={form.name} onChange={handleChange} required placeholder="Enter your full name" />
                </div>
                <div className="form__group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" value={form.email} onChange={handleChange} required placeholder="Enter your email" />
                </div>
              </div>
              <div className="form__row">
                <div className="form__group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="Enter your phone number" />
                </div>
                <div className="form__group">
                  <label htmlFor="inquiry">Inquiry Type</label>
                  <select id="inquiry" name="inquiry" value={form.inquiry} onChange={handleChange}>
                    <option value="">Select an option</option>
                    <option value="admission">Admission Inquiry</option>
                    <option value="academic">Academic Information</option>
                    <option value="fees">Fee Structure</option>
                    <option value="visit">Campus Visit</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form__group">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} required placeholder="How can we help you?" />
              </div>
              <button type="submit" className="btn btn--primary btn--full" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
