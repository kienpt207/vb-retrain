interface RecallDotsProps {
  dots: string[];
}

export function RecallDots({ dots }: RecallDotsProps) {
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {dots.map((color, i) => (
        <div
          key={i}
          style={{
            width: 11,
            height: 11,
            borderRadius: 'var(--radius-circle)',
            background: color,
          }}
        />
      ))}
    </div>
  );
}
