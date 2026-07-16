import React from 'react';
import Icon from './ui/Icon';
import { FEATURES } from '../data/content';

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Product</span>
          <h2>Everything your pipeline needs, nothing it doesn't</h2>
          <p>Built for teams who want a CRM that keeps up with them, not one they have to keep up with.</p>
        </div>

        <div className="grid features-grid">
          {FEATURES.map((feature) => (
            <div className="card card-hover feature-card" key={feature.title}>
              <div className="feature-icon">
                <Icon name={feature.icon} size={22} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
