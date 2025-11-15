import React from "react";

type SVGProps = React.SVGProps<SVGSVGElement>;

export const GroceryIcon = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 7h18l-1.5 11a2 2 0 0 1-2 1.9H6.5A2 2 0 0 1 4.5 18L3 7z"/>
    <path d="M8 7V5.5A3 3 0 0 1 11 2.5 3 3 0 0 1 14 5.5V7"/>
    <circle cx="9" cy="13.5" r="0.9" />
    <circle cx="15" cy="13.5" r="0.9" />
  </svg>
);

export const ElectricityIcon = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>
  </svg>
);

export const HealthyIcon = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 8a4 4 0 0 0-6 0 6 6 0 0 0 0 8 4 4 0 0 0 6 0 6 6 0 0 0 0-8z"/>
    <path d="M12.5 4.5c.6-.6 1.8-1 2.8-.6" />
    <path d="M14.7 3.3c.8-.2 1.6.1 2.1.6" />
  </svg>
);
