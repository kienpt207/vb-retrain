import type { ReactNode } from 'react';

interface SynthesisCardProps {
  num: string;
  title: string;
  body: ReactNode;
  sources: string;
}

export function SynthesisCard({ num, title, body, sources }: SynthesisCardProps) {
  return (
    <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: '28px 32px', marginTop: 30, border: '1px solid var(--line-500)' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-600)', background: 'var(--fill-200)', borderRadius: 'var(--radius-pill)', padding: '5px 12px', letterSpacing: '0.06em', display: 'inline-block' }}>
        {num} · SYNTHESIS
      </div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 600, color: 'var(--ink-900)', margin: '14px 0 0' }}>
        {title}
      </h2>
      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--ink-700)', margin: '10px 0 0' }}>
        {body}
      </p>
      <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 12 }}>{sources}</div>
    </div>
  );
}
