import Icon from '../components/Icon.jsx';
import { CtaBand, PageHero, Reveal, SectionHeading, ringColor } from '../components/UI.jsx';
import { ANNUAL_ACTIVITIES, AWARDS } from '../data/content.js';

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="Events & Activities"
        title="A year full of growth"
        intro="Networking, learning, celebration and service — FBI members come together throughout the year."
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Annual Calendar" title="Our Annual Activities" />
          <div className="timeline">
            {ANNUAL_ACTIVITIES.map((a, i) => (
              <Reveal
                key={a.title}
                className={`timeline-item ${i % 2 ? 'right' : 'left'}`}
                delay={60}
                style={{ '--c': ringColor(i) }}
              >
                <span className="timeline-dot">
                  <Icon name={a.icon} size={20} />
                </span>
                <div className="timeline-card">
                  <span className="activity-freq">{a.freq}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <SectionHeading
            light
            eyebrow="Entrepreneur Awards"
            title="Celebrating collective success"
            intro="Each year we honour members who live the FBI values."
          />
          <div className="award-pills">
            {AWARDS.map((a, i) => (
              <span key={a.title} className="award-pill" style={{ '--c': ringColor(i) }}>
                <Icon name="star" size={18} /> {a.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Be part of the next event" text="Join FBI to take part in meetings, workshops, the Business Expo and more." />
    </>
  );
}
