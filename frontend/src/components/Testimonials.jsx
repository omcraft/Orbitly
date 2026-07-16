import React from 'react';
import { TESTIMONIALS } from '../data/content';

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Customers</span>
          <h2>Sales teams run their pipeline on Orbitly</h2>
          <p>A few of the teams who switched and never looked back.</p>
        </div>

        <div className="grid testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <div className="card testimonial-card" key={t.name}>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-person">
                <div className="avatar">{initials(t.name)}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
