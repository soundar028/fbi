import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CtaBand, PageHero, Reveal, SectionHeading, ringColor } from '../components/UI.jsx';
import { DIGITAL_PLATFORMS, GROUPS, MONTHLY_RESPONSIBILITIES } from '../data/content.js';

export default function Groups() {
  return (
    <>
      <PageHero
        eyebrow="FBI Groups"
        title="Where members meet, give and grow"
        intro="Each FBI group brings local entrepreneurs together every month to build trust, share referrals and learn from one another."
      />

      {/* WHAT HAPPENS IN A GROUP */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Inside a Group"
              title="What happens at a monthly meeting"
              intro="Every meeting is designed around giving first — so every member leaves with new connections, ideas and opportunities."
            />
          </div>
          <div className="meeting-flow">
            {MONTHLY_RESPONSIBILITIES.map((m, i) => (
              <Reveal key={m.title} className="flow-item" delay={i * 60} style={{ '--c': ringColor(i) }}>
                <span className="flow-dot">
                  <Icon name={m.icon} size={18} />
                </span>
                <div>
                  <strong>{m.title}</strong>
                  <p>{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GROUP LIST */}
      <section className="section section-tint">
        <div className="container">
          <SectionHeading eyebrow="Find a Group" title="Our Groups" />
          {GROUPS.length ? (
            <div className="groups-grid">
              {GROUPS.map((g, i) => (
                <Reveal key={g.name} className="group-card" delay={i * 70} style={{ '--c': ringColor(i) }}>
                  <div className="group-head">
                    <h3>{g.name}</h3>
                    {g.seats && <span className="badge">{g.seats}</span>}
                  </div>
                  <ul>
                    {g.city && <li><Icon name="pin" size={16} /> {g.city}</li>}
                    {g.day && <li><Icon name="calendar" size={16} /> {g.day}{g.time ? ` · ${g.time}` : ''}</li>}
                    {g.venue && <li><Icon name="store" size={16} /> {g.venue}</li>}
                  </ul>
                  <Link to="/enrollment" className="btn btn-ghost btn-sm">Request a Seat</Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="groups-empty">
              <span className="empty-icon"><Icon name="users" size={32} /></span>
              <h3>New groups are forming</h3>
              <p>
                We’re building FBI groups across the region. Tell us where you are and we’ll connect you
                with the nearest group or invite you to help start one.
              </p>
              <div className="hero-actions center">
                <Link to="/contact" className="btn btn-primary">Find a Group Near Me</Link>
                <Link to="/enrollment" className="btn btn-ghost">Apply for Membership</Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* DIGITAL PLATFORMS */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Stay Connected"
            title="Our Digital Platforms"
            intro="The conversation continues between meetings."
          />
          <div className="platform-grid">
            {DIGITAL_PLATFORMS.map((p, i) => (
              <Reveal key={p.title} className="platform-card" delay={i * 70} style={{ '--c': ringColor(i + 2) }}>
                <span className="platform-icon"><Icon name={p.icon} size={26} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Want to visit a group meeting?" text="Members regularly invite guests. Get in touch and we’ll save you a seat at the next meeting." />
    </>
  );
}
