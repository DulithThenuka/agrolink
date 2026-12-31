import React from 'react';

/**
 * HandDrawnAccent
 * Inspired by gkurt/tegaki — a restrained hand-inked botanical underline stroke
 * that draws smoothly beneath key editorial words.
 */
export const HandDrawnAccent = ({ children, color = '#B85D2B', className = '' }) => (
  <span className={`relative inline-block ${className}`}>
    <span className="relative z-10">{children}</span>
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      fill="none"
      preserveAspectRatio="none"
      className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none overflow-visible"
    >
      <path
        d="M3 10.5C48 4.2 132 2.8 217 8.5"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        className="tegaki-stroke"
      />
    </svg>
  </span>
);

export default HandDrawnAccent;
