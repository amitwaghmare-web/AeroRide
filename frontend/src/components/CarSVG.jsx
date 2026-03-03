import React from 'react';

const CarSVG = ({ className = '', width = 220 }) => (
  <svg className={className} width={width} viewBox="0 0 640 512" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M32 192C32 173.9 46.33 160 64 160H576c17.67 0 32 13.91 32 32v96H32V192z" fill="url(#g)" opacity="0.9" />
    <path d="M160 320c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48z" fill="#111827" />
    <path d="M544 320c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48z" fill="#111827" />
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#06b6d4" />
        <stop offset="1" stopColor="#7c3aed" />
      </linearGradient>
    </defs>
  </svg>
);

export default CarSVG;
