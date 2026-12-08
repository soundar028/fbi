import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RING } from '../data/content.js';
import mark from '../assets/fbi-mark.png';

export const ringColor = (i) => RING[i % RING.length];

/** Fades children in as they scroll into view. */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0, style, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' is-shown' : ''} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, intro, center = true, light = false }) {
  return (
    <div className={`section-heading${center ? ' center' : ''}${light ? ' light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="page-hero">
      <div className="hero-dots" aria-hidden="true">
        {RING.map((c, i) => (
          <span key={c} style={{ background: c, '--i': i }} />
        ))}
      </div>
      <div className="container">
        {eyebrow && <span className="eyebrow light">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  );
}

/** The logo mark with an orbit of the six ring colours rotating around it. */
export function LogoOrbit() {
  return (
    <div className="logo-orbit" aria-hidden="true">
      <div className="orbit-track">
        {RING.map((c, i) => (
          <span key={c} className="orbit-dot" style={{ background: c, '--i': i }} />
        ))}
      </div>
      <div className="orbit-glow" />
      <img src={mark} alt="" className="orbit-logo" />
    </div>
  );
}

export function CtaBand({
  title = 'Ready to give more and grow more?',
  text = 'Join a network of ethical entrepreneurs who support each other’s growth every month.',
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link to="/enrollment" className="btn btn-accent">
            Apply for Membership
          </Link>
          <Link to="/contact" className="btn btn-outline-light">
            Visit as a Guest
          </Link>
        </div>
      </div>
    </section>
  );
}
