import React, { useState } from 'react';
import Icon from './ui/Icon';
import { PRICING } from '../data/content';

export default function Pricing() {
  const [cycle, setCycle] = useState('monthly');
  const tiers = PRICING[cycle];

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-head text-center">
          <span className="eyebrow">Pricing</span>
          <h2>Simple pricing that scales with your team</h2>
          <p>Every plan includes unlimited contacts and deals. Switch or cancel anytime.</p>
        </div>

        <div className="text-center" style={{ marginBottom: 8 }}>
          <div className="pricing-toggle" role="tablist" aria-label="Billing cycle">
            <button
              type="button"
              className={cycle === 'monthly' ? 'active' : ''}
              role="tab"
              aria-selected={cycle === 'monthly'}
              onClick={() => setCycle('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={cycle === 'annual' ? 'active' : ''}
              role="tab"
              aria-selected={cycle === 'annual'}
              onClick={() => setCycle('annual')}
            >
              Annual <span className="pricing-save">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid pricing-grid">
          {tiers.map((tier) => (
            <div className={`card price-card ${tier.featured ? 'featured' : ''}`} key={tier.name}>
              {tier.badge && <span className="price-badge">{tier.badge}</span>}
              <h3>{tier.name}</h3>
              <p className="tagline">{tier.tagline}</p>
              <div className="price-amount">
                {tier.price === null ? 'Custom' : `$${tier.price}`}
                {tier.price !== null && <span> / seat / mo</span>}
              </div>
              <ul>
                {tier.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={16} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`btn btn-block ${tier.featured ? 'btn-accent' : 'btn-ghost'}`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
