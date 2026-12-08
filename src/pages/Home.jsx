import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CtaBand, LogoOrbit, Reveal, SectionHeading, ringColor } from '../components/UI.jsx';
import {
  ANNUAL_ACTIVITIES,
  CORE_VALUES,
  GIVE_FIRST,
  HOW_IT_WORKS,
  MONTHLY_RESPONSIBILITIES,
  SITE,
} from '../data/content.js';

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <span className="pill-dot" /> Friends Business Insights Association
            </span>
            <h1>
              Give More.
              <br />
              <span className="grad-text">Grow More.</span>
            </h1>
            <p className="lead">
              FBI is a trusted network of entrepreneurs and professionals who grow together through
              generosity, ethical referrals and lasting business relationships.
            </p>
            <div className="hero-actions">
              <Link to="/enrollment" className="btn btn-primary btn-lg">
                Become a Member <Icon name="arrow" size={20} />
              </Link>
              <Link to="/about" className="btn btn-ghost btn-lg">
                Learn About FBI
              </Link>
            </div>
            <ul className="hero-tags">
              {SITE.tagline.split(' • ').map((t, i) => (
                <li key={t} style={{ '--c': ringColor(i * 2 + 1) }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-visual">
            <LogoOrbit />
          </div>
        </div>
      </section>

      {/* GIVE FIRST SYSTEM */}
      <section className="section give-first">
        <div className="container">
          <SectionHeading
            eyebrow="The FBI Give First System"
            title={<>Every member aims to give <span className="nowrap grad-text">5 × 5</span></>}
            intro="Growth starts with giving. These five goals keep every member contributing to the network."
          />
          <div className="give-grid">
            {GIVE_FIRST.map((g, i) => (
              <Reveal key={g.label} className="give-card" delay={i * 80} style={{ '--c': ringColor(i) }}>
                <div className="give-icon">
                  <Icon name={g.icon} size={26} />
                </div>
                <div className="give-num">{g.n}</div>
                <div className="give-label">{g.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            eyebrow="Our Core Values"
            title="Principles that guide every member"
            intro="Seven values shape how we meet, refer and grow together."
          />
          <div className="values-grid">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} className="value-card" delay={(i % 4) * 70} style={{ '--c': ringColor(i) }}>
                <div className="value-icon">
                  <Icon name={v.icon} size={24} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MONTHLY RESPONSIBILITIES */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Every Month"
              title="Six simple actions. Real business growth."
              intro="Our monthly member rhythm keeps relationships active and referrals flowing."
            />
            <Link to="/enrollment" className="btn btn-primary">
              See Member Commitment
            </Link>
          </div>
          <div className="monthly-grid">
            {MONTHLY_RESPONSIBILITIES.map((m, i) => (
              <Reveal key={m.title} className="monthly-item" delay={i * 60} style={{ '--c': ringColor(i) }}>
                <span className="monthly-icon">
                  <Icon name={m.icon} size={20} />
                </span>
                <div>
                  <strong>{m.title}</strong>
                  <span>{m.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-navy">
        <div className="container">
          <SectionHeading light eyebrow="How to Join" title="Your journey with FBI" />
          <div className="steps">
            {HOW_IT_WORKS.map((s, i) => (
              <Reveal key={s.step} className="step" delay={i * 90} style={{ '--c': ringColor(i + 1) }}>
                <span className="step-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Annual Activities"
            title="A full year of learning and connection"
            intro="From monthly meetings to our annual Strategy Summit and Entrepreneur Awards."
          />
          <div className="activity-grid">
            {ANNUAL_ACTIVITIES.slice(0, 4).map((a, i) => (
              <Reveal key={a.title} className="activity-card" delay={i * 70} style={{ '--c': ringColor(i) }}>
                <div className="activity-top">
                  <span className="activity-icon">
                    <Icon name={a.icon} size={24} />
                  </span>
                  <span className="activity-freq">{a.freq}</span>
                </div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="center-actions">
            <Link to="/events" className="btn btn-ghost">
              View All Activities <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
