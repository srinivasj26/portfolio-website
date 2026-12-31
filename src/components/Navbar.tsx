import React, { useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import identity from '../data/identity.json';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Patents & OSS', href: '#public-work' },
  { label: 'Journey', href: '#evolution' },
  { label: 'Skills', href: '#skills' },
  { label: 'Recognition', href: '#recognition' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const resumeUrl = identity.links?.resume ?? '/J_Srinivasalu_Resume.pdf';

  return (
    <header className="top-navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand" onClick={() => setOpen(false)}>
          <span className="navbar-mark" aria-hidden="true">JS</span>
          <span>{identity.name}</span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="navbar-link">
              {item.label}
            </a>
          ))}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-resume-btn"
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className="navbar-menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav className="navbar-mobile" aria-label="Mobile navigation">
          <div className="container navbar-mobile-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar-mobile-link"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-mobile-link navbar-mobile-resume"
              onClick={() => setOpen(false)}
            >
              Resume (PDF) ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
