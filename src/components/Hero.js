import React, { useEffect, useRef } from 'react';
import './Hero.css';

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      hero.style.setProperty('--px', `${x}px`);
      hero.style.setProperty('--py', `${y}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Hero section">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="container hero__content">
        <p className="hero__eyebrow">Welcome to the future</p>
        <h1 className="hero__headline">
          Build Something<br />
          <span className="hero__headline--accent">Legendary.</span>
        </h1>
        <p className="hero__sub">
          Titans gives your team the tools to ship faster, collaborate smarter,
          and create products your customers will love.
        </p>
        <div className="hero__actions">
          <a href="#services" className="btn btn--primary" role="button" aria-label="Get started with Titans">Get Started</a>
          <a href="#about" className="btn btn--ghost" role="button" aria-label="Learn more about Titans">Learn More</a>
        </div>
        <div className="hero__trust" aria-label="Stats">
          {[{ value: '10K+', label: 'Customers' }, { value: '99.9%', label: 'Uptime' }, { value: '4.9★', label: 'Rating' }].map(({ value, label }) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-value">{value}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
