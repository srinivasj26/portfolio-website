import React from 'react';
import identity from '../data/identity.json';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const links = identity.links;

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} {identity.name} · {identity.location}.</p>
        <p className="footer-tagline">
          <a href={links.patent} target="_blank" rel="noopener noreferrer">IPCOM000279028D</a>
          {' · '}
          <a href={links.beeaiPr} target="_blank" rel="noopener noreferrer">BeeAI PR #1491</a>
          {' · '}
          <a href={links.resume} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
        </p>
        <nav className="social-links" aria-label="Connect">
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Github size={20} aria-hidden />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={20} aria-hidden />
          </a>
          <a href={links.resume} target="_blank" rel="noopener noreferrer" aria-label="Resume PDF">
            <FileText size={20} aria-hidden />
          </a>
          <a href={links.email} aria-label="Email">
            <Mail size={20} aria-hidden />
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
