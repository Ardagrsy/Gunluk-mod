import React from 'react';

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21A3.98 3.98 0 0 1 8 22a4 4 0 0 1-3.99-4.24A4.02 4.02 0 0 1 6 14.66V9c0-1.66 1.34-3 3-3h6c1.66 0 3 1.34 3 3v5.66c.53.23.97.66.97 1.21A4 4 0 0 1 20 22a3.98 3.98 0 0 1-1.03-.79A.99.99 0 0 0 18 17v-2.34"></path>
    <path d="M12 6V2"></path>
  </svg>
);

export default TrophyIcon;
