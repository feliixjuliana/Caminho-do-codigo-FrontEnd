import React from 'react';

export const LightbulbIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 18.75a6 6 0 006-6H6a6 6 0 006 6zM12 3.75V9.75m-3.75 3.75h7.5M12 21a8.25 8.25 0 006.13-14.155A8.25 8.25 0 005.87 6.845 8.25 8.25 0 0012 21z" 
    />
  </svg>
);
