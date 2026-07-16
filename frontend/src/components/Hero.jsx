import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>
            Keep every deal <em>in orbit</em>, not falling out of the funnel
          </h1>
          <p>
            Orbitly is the CRM built around a simple idea: pipeline that updates itself, forecasts
            you can trust, and follow-ups that never fall through the cracks.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-accent">
              Start free trial
            </a>
            <a href="#features" className="btn btn-ghost">
              See how it works
            </a>
          </div>
          <p className="hero-note">14-day free trial · No credit card required</p>
          <div className="hero-trust">
            <div>
              <strong>28%</strong>
              <span>Avg. faster deal cycle</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>Rated by 1,200+ teams</span>
            </div>
            <div>
              <strong>&lt;1 day</strong>
              <span>Typical rollout time</span>
            </div>
          </div>
        </div>

        <div className="orbit-stage" role="img" aria-label="Illustration of deals orbiting a central pipeline value">
          <div className="orbit-ring orbit-ring--1" />
          <div className="orbit-ring orbit-ring--2" />
          <div className="orbit-ring orbit-ring--3" />

          <div className="orbit-node orbit-node--a">
            <div className="orbit-chip">$18.2k · Northbeam</div>
          </div>
          <div className="orbit-node orbit-node--b">
            <div className="orbit-chip">$42k · Marrow Health</div>
          </div>
          <div className="orbit-node orbit-node--c">
            <div className="orbit-chip">$9.4k · Fintrail</div>
          </div>

          <div className="orbit-core">
            <strong>$318k</strong>
            <span>Pipeline this week</span>
          </div>
        </div>
      </div>
    </section>
  );
}
