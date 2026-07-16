import React, { useState } from 'react';
import Icon from './ui/Icon';
import { useTheme } from '../context/ThemeContext';
import { NAV_LINKS } from '../data/content';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="4.5" fill="var(--accent)" />
            <ellipse cx="16" cy="16" rx="14" ry="6" stroke="var(--accent-2)" strokeWidth="1.6" />
            <circle cx="28" cy="16" r="1.8" fill="var(--accent-2)" />
          </svg>
          Orbitly
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#/admin" className="btn btn-ghost btn-sm admin-nav-link">
            <Icon name="insights" size={15} />
            Admin
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
          </button>
          <a href="#contact" className="btn btn-primary btn-sm">
            Talk to sales
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>

      <div className={`mobile-panel ${open ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>
          Talk to sales
        </a>
        <a href="#/admin" onClick={() => setOpen(false)}>
          Admin
        </a>
      </div>
    </header>
  );
}
