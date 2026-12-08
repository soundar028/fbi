import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { PageHero, Reveal, SectionHeading, ringColor } from '../components/UI.jsx';
import { AWARDS, FAQ, MEMBER_COMMITMENT, MONTHLY_RESPONSIBILITIES, SITE } from '../data/content.js';

const EMPTY = { name: '', business: '', category: '', phone: '', email: '', city: '', referredBy: '', agree: false };

export default function Enrollment() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Please enter your name';
    if (!form.business.trim()) err.business = 'Please enter your business name';
    if (!form.category.trim()) err.category = 'Please enter your business category';
    if (!/^[+\d][\d\s-]{8,}$/.test(form.phone.trim())) err.phone = 'Please enter a valid phone number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email';
    if (!form.agree) err.agree = 'Please accept the member commitment';
    return err;
  };

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;
    // TODO: connect to your backend / email service here.
    // Meanwhile, hand the enquiry to WhatsApp so nothing is lost.
    const msg = [
      'New FBI membership enquiry',
      `Name: ${form.name}`,
      `Business: ${form.business}`,
      `Category: ${form.category}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `City: ${form.city}`,
      `Referred by: ${form.referredBy}`,
    ].join('\n');
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };

  const field = (name, label, props = {}) => (
    <label className={`field${errors[name] ? ' has-error' : ''}`}>
      <span>{label}</span>
      <input name={name} value={form[name]} onChange={update} {...props} />
      {errors[name] && <em>{errors[name]}</em>}
    </label>
  );

  return (
    <>
      <PageHero
        eyebrow="Enrollment"
        title="Become an FBI Member"
        intro="Join entrepreneurs who give first, refer with integrity and grow together every month."
      />

      {/* COMMITMENT + FORM */}
      <section className="section">
        <div className="container enroll-grid">
          <div>
            <SectionHeading center={false} eyebrow="Member Commitment" title="What we ask of every member" />
            <ul className="commit-list">
              {MEMBER_COMMITMENT.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 60} style={{ '--c': ringColor(i) }}>
                  <span className="commit-check">
                    <Icon name="check" size={16} stroke={3} />
                  </span>
                  {c}
                </Reveal>
              ))}
            </ul>

            <div className="monthly-box">
              <h3>Monthly Member Responsibilities</h3>
              <div className="monthly-chips">
                {MONTHLY_RESPONSIBILITIES.map((m, i) => (
                  <span key={m.title} className="chip" style={{ '--c': ringColor(i) }}>
                    <Icon name={m.icon} size={16} /> {m.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="form-card" id="apply">
            {sent ? (
              <div className="form-success">
                <span className="success-icon">
                  <Icon name="check" size={36} stroke={3} />
                </span>
                <h3>Thank you, {form.name.split(' ')[0]}!</h3>
                <p>
                  Your enquiry has been received. Our Membership Director will contact you shortly to
                  invite you to an upcoming meeting.
                </p>
                <button className="btn btn-ghost" onClick={() => { setForm(EMPTY); setSent(false); }}>
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h3>Membership Enquiry</h3>
                <p className="form-sub">Fill in your details and we’ll get in touch.</p>
                <div className="form-grid">
                  {field('name', 'Full Name *', { autoComplete: 'name' })}
                  {field('business', 'Business Name *', { autoComplete: 'organization' })}
                  {field('category', 'Business Category *', { placeholder: 'e.g. Chartered Accountant' })}
                  {field('phone', 'Mobile Number *', { type: 'tel', autoComplete: 'tel' })}
                  {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
                  {field('city', 'City')}
                </div>
                {field('referredBy', 'Invited / Referred by (optional)')}
                <label className={`checkbox${errors.agree ? ' has-error' : ''}`}>
                  <input type="checkbox" name="agree" checked={form.agree} onChange={update} />
                  <span>I agree to uphold the FBI Member Commitment and Core Values.</span>
                </label>
                {errors.agree && <em className="error-text">{errors.agree}</em>}
                <button type="submit" className="btn btn-primary btn-block btn-lg">
                  Submit Enquiry <Icon name="arrow" size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Recognition & Awards"
            title="We celebrate those who give"
            intro="Members who live our values are recognised every year."
          />
          <div className="awards-grid">
            {AWARDS.map((a, i) => (
              <Reveal key={a.title} className="award-card" delay={i * 60} style={{ '--c': ringColor(i) }}>
                <span className="award-icon">
                  <Icon name="trophy" size={26} />
                </span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container narrow">
          <SectionHeading eyebrow="FAQ" title="Questions about joining" />
          <div className="faq">
            {FAQ.map((f, i) => (
              <div key={f.q} className={`faq-item${openFaq === i ? ' is-open' : ''}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {f.q}
                  <Icon name="plus" size={20} />
                </button>
                <div className="faq-body">
                  <p>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
