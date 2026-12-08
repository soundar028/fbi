import Icon from '../components/Icon.jsx';
import { CtaBand, PageHero, Reveal, SectionHeading, ringColor } from '../components/UI.jsx';
import { CORE_VALUES, LEADERSHIP, MISSION, SITE, VISION } from '../data/content.js';

function OrgRow({ items, start = 0, variant = '' }) {
  return (
    <div className={`org-row ${variant}`}>
      {items.map((role, i) => (
        <div key={role} className="org-node" style={{ '--c': ringColor(start + i) }}>
          {role}
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About FBI"
        title="Friends Business Insights Association"
        intro="An association of entrepreneurs and professionals built on one belief: when you give more, you grow more."
      />

      {/* VISION & MISSION */}
      <section className="section">
        <div className="container vm-grid">
          <Reveal className="vm-card vm-vision">
            <span className="vm-icon">
              <Icon name="target" size={28} />
            </span>
            <h2>Our Vision</h2>
            <ul className="check-list">
              {VISION.map((v) => (
                <li key={v}>
                  <Icon name="check" size={18} /> {v}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="vm-card vm-mission" delay={120}>
            <span className="vm-icon">
              <Icon name="mountain" size={28} />
            </span>
            <h2>Our Mission</h2>
            <ul className="check-list">
              {MISSION.map((m) => (
                <li key={m}>
                  <Icon name="check" size={18} /> {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="What We Stand For" title="Our Core Values" />
          <div className="values-list">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} className="values-row" delay={i * 50} style={{ '--c': ringColor(i) }}>
                <span className="values-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="value-icon">
                  <Icon name={v.icon} size={22} />
                </span>
                <div>
                  <h3>✔ {v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ORGANISATION */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="Organizational Structure"
            intro="A dedicated leadership team serves members and keeps the association running with integrity."
          />
          <div className="org-chart">
            <OrgRow items={LEADERSHIP.top} variant="org-top" />
            <div className="org-line" />
            <OrgRow items={LEADERSHIP.executive} start={1} variant="org-exec" />
            <div className="org-line" />
            <OrgRow items={LEADERSHIP.directors} start={0} />
            <div className="org-line" />
            <OrgRow items={LEADERSHIP.team} start={3} variant="org-team" />
          </div>
        </div>
      </section>

      {/* LONG TERM GOAL */}
      <section className="section section-navy">
        <div className="container goal">
          <span className="eyebrow light">Long-Term Goal</span>
          <p className="goal-text">
            Create a nationwide network of ethical entrepreneurs who grow together through
            <strong> collaboration, trust, leadership, and service.</strong>
          </p>
          <p className="goal-motto">“{SITE.motto}”</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
