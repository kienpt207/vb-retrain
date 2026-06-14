interface MeterBarProps {
  label: string;
  count: number;
  width: string;
  color: string;
}

export function MeterBar({ label, count, width, color }: MeterBarProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <div style={{ fontSize: 13.5, color: 'var(--ink-900)' }}>{label}</div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-500)' }}>{count}</div>
      </div>
      <div style={{ height: 10, background: 'var(--fill-200)', borderRadius: 'var(--radius-pill)' }}>
        <div style={{ width, height: 10, background: color, borderRadius: 'var(--radius-pill)' }} />
      </div>
    </div>
  );
}
