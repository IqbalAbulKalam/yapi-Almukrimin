import type { SVGProps } from 'react';

const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 200"
    width="50"
    height="50"
    {...props}
  >
    <defs>
      <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'hsl(142, 76%, 26%)', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      fill="url(#logo-gradient)"
      d="M100,10 C149.7,10 190,50.3 190,100 C190,149.7 149.7,190 100,190 C50.3,190 10,149.7 10,100 C10,50.3 50.3,10 100,10 Z"
    />
    <path
      fill="hsl(var(--background))"
      d="M100,20 C144.2,20 180,55.8 180,100 C180,144.2 144.2,180 100,180 C55.8,180 20,144.2 20,100 C20,55.8 55.8,20 100,20 Z"
    />
    <path
      fill="url(#logo-gradient)"
      d="M100,25 C141.4,25 175,58.6 175,100 C175,141.4 141.4,175 100,175 C58.6,175 25,141.4 25,100 C25,58.6 58.6,25 100,25 Z"
    />
    <path
      fill="hsl(var(--accent))"
      d="M118.54,61.46 C115.35,58.27 110.6,56.58 105.5,57.1 C96.3,58.1 90,66.1 90,75.5 C90,84.9 96.3,92.9 105.5,93.9 C110.6,94.42 115.35,92.73 118.54,89.54 C116.1,95.6 110.5,100 104,100 C96.3,100 90,93.7 90,86 L70,86 C70,104.8 85.2,120 104,120 C122.8,120 138,104.8 138,86 C138,74.9 130.5,65.4 120.5,62.3 C121.3,61.5 120.54,60.46 118.54,61.46 Z"
    />
    <path
      fill="hsl(var(--background))"
      d="M100 130a4 4 0 1 1 0 8a4 4 0 0 1 0-8zm-20-15a4 4 0 1 1 0 8a4 4 0 0 1 0-8zm40 0a4 4 0 1 1 0 8a4 4 0 0 1 0-8zm-20-85a4 4 0 1 1 0 8a4 4 0 0 1 0-8z"
    />
  </svg>
);

export default Logo;
