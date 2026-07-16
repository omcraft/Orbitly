import React from 'react';

// A tiny hand-rolled icon set (no external icon library) so every glyph on
// the page shares the same stroke weight and matches the orbit/data theme.
const PATHS = {
  pipeline: 'M4 6h16M4 12h10M4 18h6',
  forecast: 'M4 19V9m6 10V5m6 14v-7m6 7V3',
  automation: 'M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6l2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6l2.8-2.8',
  integration: 'M9 3H5a2 2 0 00-2 2v4m0 6v4a2 2 0 002 2h4m6 0h4a2 2 0 002-2v-4m0-6V5a2 2 0 00-2-2h-4',
  insights: 'M3 3v18h18M8 17V9m5 8V5m5 12v-6',
  security: 'M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z',
  check: 'M20 6L9 17l-5-5',
  chevron: 'M9 18l6-6-6-6',
  plus: 'M12 5v14M5 12h14',
  sun: 'M12 3v2m0 14v2m9-9h-2M5 12H3m14.14 6.14l-1.41-1.41M7.27 7.27L5.86 5.86m12.28 0l-1.41 1.41M7.27 16.73l-1.41 1.41M12 8a4 4 0 100 8 4 4 0 000-8z',
  moon: 'M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 6l12 12M18 6L6 18',
};

export default function Icon({ name, size = 20, strokeWidth = 1.8, className = '' }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
