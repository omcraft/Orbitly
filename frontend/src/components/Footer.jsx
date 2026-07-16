import React from 'react';
import Icon from './ui/Icon';

const LINK_GROUPS = [
  {
    title: 'Product',
    links: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Help center', 'API docs', 'Status', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand">
              <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="4.5" fill="var(--accent)" />
                <ellipse cx="16" cy="16" rx="14" ry="6" stroke="var(--accent-2)" strokeWidth="1.6" />
                <circle cx="28" cy="16" r="1.8" fill="var(--accent-2)" />
              </svg>
              Orbitly
            </a>
            <p>The CRM that keeps every deal in orbit — pipeline, forecasting, and automation for growing sales teams.</p>
            <div className="social-row">
              <a href="#top" aria-label="Orbitly on X">
                <Icon name="close" size={14} />
              </a>
              <a href="#top" aria-label="Orbitly on LinkedIn">
                <Icon name="pipeline" size={14} />
              </a>
              <a href="#top" aria-label="Orbitly on YouTube">
                <Icon name="forecast" size={14} />
              </a>
            </div>
          </div>

          {LINK_GROUPS.map((group) => (
            <div className="footer-col" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Orbitly, Inc. All rights reserved.</span>
          <span>
            Made for the HelloAaye React Full Stack Intern assessment · <a href="#/admin">Admin</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
