import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import publicWorkData from '../data/publicWork.json';

type PublicWorkItem = {
  kind: string;
  id: string;
  date: string;
  title: string;
  summary: string;
  url: string;
  cta: string;
};

const items = publicWorkData as PublicWorkItem[];

const PublicWork: React.FC = () => {
  if (!items.length) return null;

  return (
    <section id="public-work" className="section-padding public-work-section" aria-labelledby="public-work-heading">
      <div className="container">
        <div className="scroll-reveal">
          <span className="section-label animate-fade-in-up">Public Work &amp; IP</span>
          <div className="section-header animate-fade-in-up delay-100">
            <BookOpen className="section-icon" size={32} aria-hidden />
            <h2 id="public-work-heading">Patents &amp; open source</h2>
          </div>
        </div>

        <div className="public-work-grid">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="public-work-card glass-panel scroll-reveal animate-fade-in-up"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="public-work-meta">
                <span className="public-work-kind">{item.kind}</span>
                <span className="public-work-date">{item.date} · {item.id}</span>
              </div>
              <h3 className="public-work-title">{item.title}</h3>
              <p className="public-work-summary">{item.summary}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="public-work-link"
              >
                <span>{item.cta}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicWork;
