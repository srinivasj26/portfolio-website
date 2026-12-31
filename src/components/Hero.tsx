import React from 'react';
import identity from '../data/identity.json';
import MagneticButton from './MagneticButton';
import Scene from './Scene';

const Hero: React.FC = () => {
  const resumeUrl = identity.links?.resume ?? '/J_Srinivasalu_Resume.pdf';

  return (
    <section id="home" className="hero-section">
      <div className="hero-background">
        <Scene />
      </div>

      <div className="container hero-content-wrapper">
        <div className="hero-text-content scroll-reveal">
          <p className="hero-greeting animate-fade-in-up">
            {identity.name} · {identity.location}
          </p>

          <h1 className="hero-title animate-fade-in-up delay-100">
            {identity.title}.
          </h1>

          {identity.subtitle && (
            <p className="hero-subtitle-line animate-fade-in-up delay-150">
              {identity.subtitle}
            </p>
          )}

          <p className="hero-description animate-fade-in-up delay-200">
            {identity.tagline}
          </p>

          <div className="hero-actions animate-fade-in-up delay-300">
            <MagneticButton
              className="btn btn-primary"
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View my work
            </MagneticButton>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline hero-link-btn"
            >
              Resume (PDF)
            </a>
          </div>

          <div className="hero-quick-links animate-fade-in-up delay-300" aria-label="Profile links">
            <a href={identity.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={identity.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={identity.links.patent} target="_blank" rel="noopener noreferrer">IPCOM000279028D ↗</a>
            <a href={identity.links.beeaiPr} target="_blank" rel="noopener noreferrer">BeeAI PR #1491 ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
