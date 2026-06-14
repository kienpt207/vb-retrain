import type { ReactNode, CSSProperties } from 'react';

interface PillProps {
  children: ReactNode;
  variant?: 'accent' | 'neutral' | 'accentTint';
  size?: 'sm' | 'md';
  onClick?: () => void;
}

export function Pill({ children, variant = 'neutral', size = 'md', onClick }: PillProps) {
  const baseStyle: CSSProperties = {
    display: 'inline-block',
    borderRadius: 'var(--radius-pill)',
    fontWeight: 600,
    whiteSpace: 'nowrap' as const,
    cursor: onClick ? 'pointer' : 'default',
    fontFamily: 'var(--font-body)',
  };

  const sizeStyle: CSSProperties = size === 'sm'
    ? { fontSize: 12, padding: '4px 10px' }
    : { fontSize: 13, padding: '7px 14px' };

  const variantStyle: CSSProperties =
    variant === 'accent'
      ? { color: 'var(--surface-app)', background: 'var(--accent-600)' }
      : variant === 'accentTint'
      ? { color: 'var(--accent-600)', background: 'var(--accent-tint)' }
      : { color: 'var(--ink-500)', background: 'var(--fill-200)' };

  return (
    <div style={{ ...baseStyle, ...sizeStyle, ...variantStyle }} onClick={onClick}>
      {children}
    </div>
  );
}
