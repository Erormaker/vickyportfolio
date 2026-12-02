import React from 'react';

export const BRAND: Record<string, (size: number, className: string) => React.ReactNode> = {
  'Java': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M11 26c0 0 5 1.5 10 0s3-2 3-2-2 1-5 1.5-8 .5-8 .5zm-1.5 2.5c0 0 6 1.8 12.5 0s3.5-2.5 3.5-2.5-2.5 1.2-6.5 1.8-9.5.7-9.5.7zM16 2s-4 4-2 7 6 4 2 8c0 0 4-2 2-5s-5-4-2-7 0-3 0-3z" fill="#E76F00"/>
      <path d="M20 7s2 2 1 4-4 3-1 6c0 0 3-1.5 1.5-4s-3.5-3-1.5-6z" fill="#5382A1"/>
      <path d="M8 22c5 1 12 1 17-1 0 0-3 2-8 2.5-5 .5-9-1.5-9-1.5z" fill="#E76F00"/>
    </svg>
  ),
  'JavaScript': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className}>
      <rect width="32" height="32" rx="6" fill="#F7DF1E"/>
      <path d="M18 13.5v11.2c0 3.2-1.8 4.3-4.5 4.3-2.3 0-3.8-1.2-4.5-2.4l2.4-1.5c.5.8 1.1 1.4 2.1 1.4 1.1 0 1.8-.5 1.8-2.3V13.5h2.7zm7.5 7.2c.8 1.3 1.8 2.2 3.4 2.2 1.4 0 2.3-.7 2.3-1.7 0-1.2-1-1.6-2.6-2.3l-.9-.4c-2.6-1.1-4.3-2.5-4.3-5.3 0-2.6 2-4.6 5.2-4.6 2.3 0 3.9.8 5 2.7l-2.2 1.4c-.6-1-1.3-1.5-2.8-1.5-1.3 0-2 .7-2 1.6 0 1 .8 1.4 2.3 2.1l.9.4c3.1 1.3 4.7 2.6 4.7 5.5 0 3.1-2.4 4.9-5.7 4.9-3.2 0-5.3-1.6-6.3-3.6l2.3-1.4z" fill="#000000" transform="scale(0.7) translate(4, 4)"/>
    </svg>
  ),
  'SQL': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#003B57"/>
      <ellipse cx="16" cy="10" rx="9" ry="3.5" stroke="#ffffff" strokeWidth="2" fill="none"/>
      <path d="M7 10v6c0 2 4 3.5 9 3.5s9-1.5 9-3.5v-6" stroke="#ffffff" strokeWidth="2" fill="none"/>
      <path d="M7 16v6c0 2 4 3.5 9 3.5s9-1.5 9-3.5v-6" stroke="#ffffff" strokeWidth="2" fill="none"/>
    </svg>
  ),
  'Spring Boot': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M16 2.5L3.5 9.7v14.6L16 31.5l12.5-7.2V9.7L16 2.5z" fill="#6DB33F"/>
      <path d="M16 6.8c-5.2 0-9.4 4.2-9.4 9.4 0 3.2 1.6 6 4.1 7.7l8.2-14.2c-.9-1.8-1.8-2.9-2.9-2.9zm1.8 3.8l-8.5 14.7c1.9 1 4.2 1.6 6.7 1.6 5.2 0 9.4-4.2 9.4-9.4 0-3.3-1.7-6.2-4.3-7.9l-3.3 1z" fill="#ffffff"/>
    </svg>
  ),
  'Spring MVC': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M16 2.5L3.5 9.7v14.6L16 31.5l12.5-7.2V9.7L16 2.5z" fill="#6DB33F"/>
      <path d="M16 6.8c-5.2 0-9.4 4.2-9.4 9.4 0 3.2 1.6 6 4.1 7.7l8.2-14.2c-.9-1.8-1.8-2.9-2.9-2.9zm1.8 3.8l-8.5 14.7c1.9 1 4.2 1.6 6.7 1.6 5.2 0 9.4-4.2 9.4-9.4 0-3.3-1.7-6.2-4.3-7.9l-3.3 1z" fill="#ffffff"/>
    </svg>
  ),
  'Spring Data JPA': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M16 2.5L3.5 9.7v14.6L16 31.5l12.5-7.2V9.7L16 2.5z" fill="#6DB33F"/>
      <path d="M16 6.8c-5.2 0-9.4 4.2-9.4 9.4 0 3.2 1.6 6 4.1 7.7l8.2-14.2c-.9-1.8-1.8-2.9-2.9-2.9zm1.8 3.8l-8.5 14.7c1.9 1 4.2 1.6 6.7 1.6 5.2 0 9.4-4.2 9.4-9.4 0-3.3-1.7-6.2-4.3-7.9l-3.3 1z" fill="#ffffff"/>
    </svg>
  ),
  'Hibernate': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#59666C"/>
      <path d="M10 7v18h3.5v-7h5v7H22V7h-3.5v7h-5V7H10z" fill="#ffffff"/>
    </svg>
  ),
  'Node.js': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M16 3l11.5 6.6v13.3L16 29.5 4.5 22.9V9.6L16 3z" fill="#339933"/>
      <path d="M16 8l7 4v8l-7 4-7-4v-8l7-4z" fill="#ffffff" opacity="0.9"/>
    </svg>
  ),
  'Express.js': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="currentColor">
      <rect width="32" height="32" rx="6" fill="#000000"/>
      <text x="7" y="21" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace">ex</text>
    </svg>
  ),
  'React.js': (size, className) => (
    <svg viewBox="-11.5 -10.23174 23 20.46348" style={{ width: size, height: size }} className={className}>
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  ),
  'HTML5': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M6 3l2.2 24.6 7.8 2.2 7.8-2.2L26 3H6z" fill="#E34F26"/>
      <path d="M16 5.2v22.4l6.1-1.7 1.8-20.7H16z" fill="#EF652A"/>
      <path d="M10.2 9.4h11.6l-.3 3.1H10.5l.3 3.1h10.3l-.8 8.6-4.3 1.2-4.3-1.2-.3-3.6h-3.1l.5 6.2 7.2 2 7.2-2 1-11.2.3-3.1.3-3.1H10.2z" fill="#ffffff"/>
    </svg>
  ),
  'CSS3': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M6 3l2.2 24.6 7.8 2.2 7.8-2.2L26 3H6z" fill="#1572B6"/>
      <path d="M16 5.2v22.4l6.1-1.7 1.8-20.7H16z" fill="#33A9DC"/>
      <path d="M10.2 9.4h11.6l-.3 3.1H10.5l.3 3.1h10.3l-.8 8.6-4.3 1.2-4.3-1.2-.3-3.6h-3.1l.5 6.2 7.2 2 7.2-2 1-11.2.3-3.1.3-3.1H10.2z" fill="#ffffff"/>
    </svg>
  ),
  'MySQL': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#00758F"/>
      <path d="M7 21c3-6 8-11 15-11 2 0 4 1 5 3-3-1-6 0-8 2-2 3-3 6-5 6-3 0-5-2-7 0z" fill="#F29111"/>
      <circle cx="12" cy="15" r="1.5" fill="#ffffff"/>
    </svg>
  ),
  'JDBC': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#E76F00"/>
      <text x="16" y="21" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">JDBC</text>
    </svg>
  ),
  'Git': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <path d="M30 14.5L17.5 2c-.7-.7-1.8-.7-2.5 0l-2.4 2.4 3.2 3.2c.8-.3 1.7-.1 2.3.5.6.6.8 1.5.5 2.3l3.1 3.1c.8-.3 1.7-.1 2.3.5.8.8.8 2.2 0 3.1-.8.8-2.2.8-3.1 0-.7-.7-.9-1.7-.5-2.5l-2.9-2.9v7.1c.2.2.4.4.5.7.8.8.8 2.2 0 3.1-.8.8-2.2.8-3.1 0-.8-.8-.8-2.2 0-3.1.3-.3.7-.5 1.2-.6V10.8c-.5-.1-.9-.3-1.2-.6-.7-.7-.8-1.7-.4-2.5L12 4.6 2 14.6c-.7.7-.7 1.8 0 2.5l12.5 12.5c.7.7 1.8.7 2.5 0L30 17c.7-.7.7-1.8 0-2.5z" fill="#F05032"/>
    </svg>
  ),
  'GitHub': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M16 2C8.27 2 2 8.27 2 16c0 6.19 4.01 11.43 9.58 13.29.7.13.96-.3.96-.67v-2.35c-3.9.85-4.72-1.88-4.72-1.88-.64-1.62-1.56-2.05-1.56-2.05-1.27-.87.1-.85.1-.85 1.41.1 2.15 1.45 2.15 1.45 1.25 2.15 3.28 1.53 4.08 1.17.13-.91.49-1.53.89-1.88-3.11-.35-6.38-1.56-6.38-6.93 0-1.53.55-2.78 1.44-3.76-.14-.35-.63-1.78.14-3.71 0 0 1.18-.38 3.85 1.44 1.12-.31 2.32-.47 3.52-.47s2.4.16 3.52.47c2.67-1.82 3.85-1.44 3.85-1.44.77 1.93.28 3.36.14 3.71.9.98 1.44 2.23 1.44 3.76 0 5.38-3.28 6.57-6.4 6.92.5.44.95 1.3.95 2.62v3.89c0 .38.26.81.97.67C25.99 27.43 30 22.18 30 16c0-7.73-6.27-14-14-14z"/>
    </svg>
  ),
  'Maven': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#C71A36"/>
      <path d="M9 24L16 7l7 17-7-4-7 4z" fill="#ffffff"/>
    </svg>
  ),
  'Postman': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="16" fill="#FF6C37"/>
      <path d="M22 13c-1.5-2-4-3-6.5-2.5-3 .6-5 3.5-4.5 6.5.4 2.5 2.5 4.5 5 4.5 1.5 0 3-.5 4-1.5l1.5 1.5c-1.5 1.5-3.5 2-5.5 2-4 0-7.5-3-8-7-.6-4.5 2.5-8.5 7-9 3.5-.4 7 1.5 8.5 4.5l-1.5 1z" fill="#ffffff"/>
    </svg>
  ),
  'Vercel': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="currentColor">
      <path d="M16 4L30 28H2L16 4z"/>
    </svg>
  ),
  'IntelliJ IDEA': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#000000"/>
      <rect x="4" y="4" width="24" height="24" rx="3" fill="#21D789" opacity="0.3"/>
      <text x="16" y="21" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">IJ</text>
    </svg>
  ),
  'VS Code': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="6" fill="#007ACC"/>
      <path d="M23 7l-7 6-4-3-2 1v10l2 1 4-3 7 6V7z" fill="#ffffff"/>
    </svg>
  ),
  'Socket.IO': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="16" fill="#010101"/>
      <circle cx="16" cy="16" r="9" stroke="#ffffff" strokeWidth="2"/>
      <path d="M14 11l5 5-5 5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  'Besant': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="8" fill="#e65100"/>
      <text x="16" y="21" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">BT</text>
    </svg>
  ),
  'Degree': (size, className) => (
    <svg viewBox="0 0 32 32" style={{ width: size, height: size }} className={className} fill="none">
      <rect width="32" height="32" rx="8" fill="#1565c0"/>
      <path d="M16 8l10 5-10 5-10-5 10-5zm0 12l8-4v5l-8 4-8-4v-5l8 4z" fill="#ffffff"/>
    </svg>
  ),
};

export const CONCEPT: Record<string, (size: number, className: string) => React.ReactNode> = {
  'OOP': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="8"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  'MVC Architecture': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="6" height="6" rx="1"/>
      <rect x="15" y="3" width="6" height="6" rx="1"/>
      <rect x="9" y="15" width="6" height="6" rx="1"/>
      <path d="M6 9v3h6m6-3v3h-6m0 0v3"/>
    </svg>
  ),
  'JWT Auth': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="11" width="14" height="10" rx="2"/>
      <path d="M8 11V7a4 4 0 018 0v4"/>
    </svg>
  ),
  'CRUD Operations': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 6h16M4 12h16M4 18h16"/>
    </svg>
  ),
  'REST APIs': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="6" cy="12" r="3"/>
      <circle cx="18" cy="12" r="3"/>
      <path d="M9 12h6"/>
    </svg>
  ),
  'Responsive Design': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="12" rx="1"/>
      <rect x="8" y="16" width="8" height="4" rx="1"/>
    </svg>
  ),
  'Schema Design': (size, className) => (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="6" rx="7" ry="3"/>
      <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/>
      <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>
    </svg>
  ),
};

export function isBrand(name: string): boolean {
  return name in BRAND;
}

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
  grayscale?: boolean;
}

export function TechLogo({ name, size = 24, className = '', grayscale = false }: TechLogoProps) {
  const filterClass = grayscale ? 'grayscale contrast-125 opacity-75' : '';
  const finalClass = `${filterClass} ${className}`.trim();

  if (name in BRAND) {
    return BRAND[name](size, finalClass);
  }
  if (name in CONCEPT) {
    return CONCEPT[name](size, finalClass);
  }

  // Fallback icon
  return (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size }} className={finalClass} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 8v4l3 3"/>
    </svg>
  );
}
