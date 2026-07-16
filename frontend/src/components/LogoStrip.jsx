import React from 'react';

const LOGOS = ['Northbeam', 'Fintrail', 'Marrow Health', 'Cassini Labs', 'Ledgerline'];

export default function LogoStrip() {
  return (
    <div className="logo-strip">
      <div className="container">
        <div className="logo-row">
          <span>Trusted by revenue teams at</span>
          {LOGOS.map((logo) => (
            <span key={logo}>{logo}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
