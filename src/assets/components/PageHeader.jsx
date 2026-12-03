import React from 'react';
import { Link } from 'react-router-dom';

export default function PageHeader({ currentTitle, currentSection = 'Legal' }) {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link to="/" className="wordmark" aria-label="Blink home">
          blink<span>/</span>eye comfort
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {currentTitle && (
            <span
              className="subpage-nav-badge"
              style={{ margin: 0, display: 'inline-flex' }}
            >
              {currentSection} / {currentTitle}
            </span>
          )}
          <Link to="/" className="back-btn" aria-label="Back to home page">
            <svg className="arrow-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M14 8H3m5-6L2 8l6 6" /></svg> Back to Home
          </Link>
        </div>
      </div>
    </header>
  );
}
