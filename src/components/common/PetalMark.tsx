interface PetalMarkProps {
  color?: string;
  size?: number;
  opacity?: number;
}

export function PetalMark({ color = 'var(--ink-500)', size = 16, opacity = 1 }: PetalMarkProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        background: color,
        borderRadius: '0 50% 0 50%',
        transform: 'rotate(45deg)',
        flexShrink: 0,
        opacity,
        transition: 'background 0.5s ease, opacity 0.5s ease',
      }}
    />
  );
}
