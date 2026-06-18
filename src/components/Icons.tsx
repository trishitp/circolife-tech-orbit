import type { CSSProperties } from 'react';

const stroke = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function CircolifeLogo({ size = 26, color = '#A14996' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 12c-1.8-2.5-3.6-3.8-5.5-3.8a3.8 3.8 0 1 0 0 7.6c1.9 0 3.7-1.3 5.5-3.8zm0 0c1.8 2.5 3.6 3.8 5.5 3.8a3.8 3.8 0 0 0 0-7.6c-1.9 0-3.7 1.3-5.5 3.8z" />
    </svg>
  );
}

export function ToolIcon({ iconKey, size = 24 }: { iconKey: string; size?: number }) {
  switch (iconKey) {
    case 'zoho':
      return <CircolifeLogo size={size} color="currentColor" />;
    case 'truth-engine':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <polyline points="2 12 6 12 9 5 15 19 18 12 22 12" />
        </svg>
      );
    case 'dashboard-360':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.6" />
        </svg>
      );
    case 'v2-360':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <circle cx="12" cy="10" r="3" />
          <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
          <path d="M3 8V5a2 2 0 0 1 2-2h3" />
          <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
        </svg>
      );
    case 'cra':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z" />
          <path d="M9 11.5l2.2 2.2L15 10" />
        </svg>
      );
    case 'casper':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <path d="M12 3l1.7 4.6L18.3 9.3 13.7 11 12 15.6 10.3 11 5.7 9.3 10.3 7.6z" />
          <path d="M18 14.5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" />
        </svg>
      );
    case 'inspect':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <path d="M3 8V5a2 2 0 0 1 2-2h3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M21 16v3a2 2 0 0 1-2 2h-3" />
          <path d="M3 12s2.7-4 9-4 9 4 9 4-2.7 4-9 4-9-4-9-4z" />
          <circle cx="12" cy="12" r="1.8" />
        </svg>
      );
    case 'social-loom':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...stroke}>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <path d="m10 9.5 4.5 2.5L10 14.5z" />
        </svg>
      );
    case 'daas':
      return (
        <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" {...stroke}>
          <ellipse cx="12" cy="5.5" rx="7" ry="3" />
          <path d="M5 5.5v6c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9v-6" />
          <path d="M5 11.5v6c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9v-6" />
        </svg>
      );
    case 'savings':
      return (
        <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" {...stroke}>
          <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
          <polyline points="16 17 22 17 22 11" />
        </svg>
      );
    case 'pricing':
      return (
        <svg width={size - 1} height={size - 1} viewBox="0 0 24 24" {...stroke}>
          <path d="M3.5 12.5 11 5h6.5a1 1 0 0 1 1 1V12.5L11 20z" />
          <circle cx="14.5" cy="9.5" r="1.4" />
        </svg>
      );
    case 'app-v2':
      return (
        <svg width={size + 2} height={size + 2} viewBox="0 0 24 24" {...stroke}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
        </svg>
      );
    case 'b2b':
      return (
        <svg width={size + 2} height={size + 2} viewBox="0 0 24 24" {...stroke}>
          <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16" />
          <path d="M14 10h5a1 1 0 0 1 1 1v10" />
          <line x1="7.5" y1="8" x2="10.5" y2="8" />
          <line x1="7.5" y1="12" x2="10.5" y2="12" />
          <line x1="7.5" y1="16" x2="10.5" y2="16" />
          <line x1="3" y1="21" x2="21" y2="21" />
        </svg>
      );
    default:
      return null;
  }
}

export function nodeButtonStyle(
  accent: string,
  size: number,
  large?: boolean,
): CSSProperties {
  const rgb = accent === '#2E8FE6'
    ? '46,143,230'
    : accent === '#A14996'
      ? '161,73,150'
      : accent === '#B46DAB'
        ? '180,109,171'
        : '20,160,58';

  return {
    width: size,
    height: size,
    borderRadius: '50%',
    border: large ? `1.5px solid rgba(${rgb},.55)` : `1px solid rgba(${rgb},.5)`,
    background: `radial-gradient(circle at 30% 25%,rgba(${rgb},.30),rgba(${rgb},.10))`,
    color: accent,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
    boxShadow: large ? '0 8px 22px rgba(0,0,0,.22)' : '0 6px 18px rgba(0,0,0,.18)',
    transition: 'transform .2s,box-shadow .2s',
  };
}
