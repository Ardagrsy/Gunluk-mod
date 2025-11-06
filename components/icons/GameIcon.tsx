import React from 'react';

const GameIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20.4 13.4a9 9 0 1 0-10.8 10.8" />
    <path d="M16 16c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4Z" />
    <path d="m4 4 4 4" />
    <path d="M10 4h4" />
    <path d="M4 10v4" />
  </svg>
);

export default GameIcon;
