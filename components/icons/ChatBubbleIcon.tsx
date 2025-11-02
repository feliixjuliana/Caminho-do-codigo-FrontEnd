import React from 'react';

export const ChatBubbleIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72.372a3.527 3.527 0 01-3.72 0l-3.72-.372A2.097 2.097 0 013 14.894v-4.286c0-.97.616-1.813 1.5-2.097m14.25 0a2.097 2.097 0 00-1.5-2.097l-3.72-.372a3.527 3.527 0 00-3.72 0l-3.72.372A2.097 2.097 0 003 8.511m14.25 0V6"
    />
  </svg>
);
