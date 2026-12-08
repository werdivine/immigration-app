import { useState } from 'react';
import type { DestinationId } from '../data/wwicsData';

export function WwicsWordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="6"
          fill={inverted ? '#1a457c' : '#123461'}
        />
        <circle cx="18" cy="18" r="10.5" stroke="#ffffff" strokeWidth="1.5" />
        <ellipse cx="18" cy="18" rx="5.2" ry="10.5" stroke="#ffffff" strokeWidth="1.35" />
        <line x1="7.8" y1="14.5" x2="28.2" y2="14.5" stroke="#ffffff" strokeWidth="1.25" />
        <line x1="7.8" y1="21.5" x2="28.2" y2="21.5" stroke="#ffffff" strokeWidth="1.25" />
        <path
          d="M23.5 8.5L28.5 8.5L28.5 13.5"
          stroke="#f3921b"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-xl font-extrabold tracking-tight leading-none ${
          inverted ? 'text-white' : 'text-[#0b2449]'
        }`}
      >
        WWICS
      </span>
    </span>
  );
}

export function DestinationFlag({
  destination,
  className = 'w-9 h-6',
}: {
  destination: DestinationId;
  className?: string;
}) {
  const sharedClass = `${className} rounded-[3px] shrink-0 ring-1 ring-slate-900/10 overflow-hidden`;

  switch (destination) {
    case 'canada':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#ffffff" />
          <rect width="9" height="24" fill="#d80621" />
          <rect x="27" width="9" height="24" fill="#d80621" />
          <path
            d="M18 5.2L19.3 8.8L21.9 7.8L21 10.6L23.5 11.4L21.3 13.3L22 15.2L18.8 14.8L18.8 18.6L17.2 18.6L17.2 14.8L14 15.2L14.7 13.3L12.5 11.4L15 10.6L14.1 7.8L16.7 8.8L18 5.2Z"
            fill="#d80621"
          />
        </svg>
      );
    case 'australia':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#c8102e" strokeWidth="1" />
          <path d="M9 0V12M0 6H18" stroke="#ffffff" strokeWidth="3.6" />
          <path d="M9 0V12M0 6H18" stroke="#c8102e" strokeWidth="2" />
          <circle cx="9" cy="18" r="2.1" fill="#ffffff" />
          <circle cx="27" cy="6.5" r="1.3" fill="#ffffff" />
          <circle cx="24" cy="11.5" r="1.2" fill="#ffffff" />
          <circle cx="30" cy="10.5" r="1.2" fill="#ffffff" />
          <circle cx="27.5" cy="17.5" r="1.4" fill="#ffffff" />
        </svg>
      );
    case 'usa':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#ffffff" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#b22234" />
          ))}
          <rect width="16" height="13" fill="#3c3b6e" />
          <g fill="#ffffff">
            <circle cx="3.2" cy="3" r="0.8" />
            <circle cx="7.2" cy="3" r="0.8" />
            <circle cx="11.2" cy="3" r="0.8" />
            <circle cx="5.2" cy="6.2" r="0.8" />
            <circle cx="9.2" cy="6.2" r="0.8" />
            <circle cx="13.2" cy="6.2" r="0.8" />
            <circle cx="3.2" cy="9.5" r="0.8" />
            <circle cx="7.2" cy="9.5" r="0.8" />
            <circle cx="11.2" cy="9.5" r="0.8" />
          </g>
        </svg>
      );
    case 'uk':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#ffffff" strokeWidth="4.4" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#c8102e" strokeWidth="2.1" />
          <path d="M18 0V24M0 12H36" stroke="#ffffff" strokeWidth="6.4" />
          <path d="M18 0V24M0 12H36" stroke="#c8102e" strokeWidth="3.6" />
        </svg>
      );
    case 'new-zealand':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#ffffff" strokeWidth="2.2" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#c8102e" strokeWidth="1" />
          <path d="M9 0V12M0 6H18" stroke="#ffffff" strokeWidth="3.6" />
          <path d="M9 0V12M0 6H18" stroke="#c8102e" strokeWidth="2" />
          <circle cx="27" cy="6" r="1.4" fill="#c8102e" stroke="#ffffff" strokeWidth="0.6" />
          <circle cx="23.5" cy="11.5" r="1.3" fill="#c8102e" stroke="#ffffff" strokeWidth="0.6" />
          <circle cx="30.5" cy="10.8" r="1.3" fill="#c8102e" stroke="#ffffff" strokeWidth="0.6" />
          <circle cx="27" cy="18" r="1.5" fill="#c8102e" stroke="#ffffff" strokeWidth="0.6" />
        </svg>
      );
    case 'europe':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#003399" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const cx = 18 + Math.cos(angle) * 6.8;
            const cy = 12 + Math.sin(angle) * 6.8;
            return <circle key={i} cx={cx} cy={cy} r="1" fill="#ffcc00" />;
          })}
        </svg>
      );
    case 'caribbean':
      return (
        <svg viewBox="0 0 36 24" className={sharedClass} aria-hidden="true">
          <rect width="36" height="24" fill="#00778b" />
          <path d="M0 16C9 12 27 20 36 15V24H0V16Z" fill="#009639" />
          <circle cx="18" cy="10" r="4.4" fill="#f3921b" />
          <path d="M12 19L18 13L24 19H12Z" fill="#0b2449" />
        </svg>
      );
  }
}

export function PartnerEmblem({ id }: { id: string }) {
  switch (id) {
    case 'global-law-offices':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#0b2449" />
          <path d="M18 8V26M11 26H25" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 13H26" stroke="#f3921b" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 13L7.5 19H12.5L10 13ZM26 13L23.5 19H28.5L26 13Z" stroke="#ffffff" strokeWidth="1.3" />
        </svg>
      );
    case 'cchs':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#123461" />
          <path d="M18 9L28 14L18 19L8 14L18 9Z" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 16.5V22.5C12 24 14.7 25.5 18 25.5C21.3 25.5 24 24 24 22.5V16.5" stroke="#f3921b" strokeWidth="1.7" />
        </svg>
      );
    case 'ciet':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#123461" />
          <polygon points="18,8 27,13 27,23 18,28 9,23 9,13" stroke="#ffffff" strokeWidth="1.6" />
          <circle cx="18" cy="18" r="3.5" fill="#f3921b" />
        </svg>
      );
    default:
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect width="36" height="36" rx="6" fill="#0b2449" />
          <path d="M9 24L15 14L20 19L27 11" stroke="#f3921b" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 26H27" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#0b2449] via-[#123461] to-[#1a457c] text-white/80 p-6 ${className ?? ''}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm font-semibold tracking-wide text-center">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
