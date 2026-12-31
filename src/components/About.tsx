import React from 'react';
import identity from '../data/identity.json';
import { User } from 'lucide-react';

const About: React.FC = () => {
  const paragraphs = identity.aboutParagraphs ?? [];

  return (
    <section id="about" className="section-padding about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid scroll-reveal">
          <div className="about-content">
            <span className="section-label animate-fade-in-up">About</span>
            <div className="section-header animate-fade-in-up delay-100">
              <User className="section-icon" size={32} aria-hidden />
              <h2 id="about-heading">About me</h2>
            </div>

            <div className="glass-panel text-content animate-fade-in-up delay-200">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} className={`delay-${(idx + 1) * 100}`}>
                  {paragraph}
                </p>
              ))}
              <dl className="about-facts">
                <div>
                  <dt>Experience</dt>
                  <dd>4.5+ years @ IBM</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{identity.location}</dd>
                </div>
                <div>
                  <dt>Public IP &amp; OSS</dt>
                  <dd>Patent Co-Inventor · BeeAI PR #1491</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
