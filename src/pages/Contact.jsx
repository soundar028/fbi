import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { PageHero, ringColor } from '../components/UI.jsx';
import { SITE } from '../data/content.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: 'Visit as a guest', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and mobile number.');
      return;
    }
    setError('');
    // TODO: connect to your backend / email service here.
    const msg = `Enquiry from FBI website\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nSubject: ${form.subject}\n${form.message}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };

  const cards = [
    { icon: 'phone', title: 'Call Us', value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
    { icon: 'mail', title: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'chat', title: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${SITE.whatsapp}` },
    { icon: 'pin', title: 'Location', value: SITE.address },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s grow together"
        intro="Want to visit a meeting, join a group or partner with FBI? We’d love to hear from you."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-cards">
            {cards.map((c, i) => {
              const inner = (
                <>
                  <span className="contact-icon"><Icon name={c.icon} size={22} /></span>
                  <div>
                    <strong>{c.title}</strong>
                    <span>{c.value}</span>
                  </div>
                </>
              );
              return c.href ? (
                <a key={c.title} href={c.href} className="contact-card" style={{ '--c': ringColor(i) }}
                   target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={c.title} className="contact-card" style={{ '--c': ringColor(i) }}>{inner}</div>
              );
            })}
          </div>

          <div className="form-card">
            {sent ? (
              <div className="form-success">
                <span className="success-icon"><Icon name="check" size={36} stroke={3} /></span>
                <h3>Message sent!</h3>
                <p>Thank you for reaching out. A member of our team will get back to you soon.</p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Send us a message</h3>
                <p className="form-sub">We usually respond within one working day.</p>
                <div className="form-grid">
                  <label className="field"><span>Name *</span><input name="name" value={form.name} onChange={update} autoComplete="name" /></label>
                  <label className="field"><span>Mobile *</span><input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" /></label>
                </div>
                <label className="field"><span>Email</span><input name="email" type="email" value={form.email} onChange={update} autoComplete="email" /></label>
                <label className="field">
                  <span>I’m interested in</span>
                  <select name="subject" value={form.subject} onChange={update}>
                    <option>Visit as a guest</option>
                    <option>Membership</option>
                    <option>Starting a new group</option>
                    <option>Events & sponsorship</option>
                    <option>Something else</option>
                  </select>
                </label>
                <label className="field"><span>Message</span><textarea name="message" rows="4" value={form.message} onChange={update} /></label>
                {error && <em className="error-text">{error}</em>}
                <button type="submit" className="btn btn-primary btn-block btn-lg">Send Message <Icon name="arrow" size={20} /></button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
