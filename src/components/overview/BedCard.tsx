import { useState } from 'react';
import type { Bed } from '../../types';
import { RecallDots } from '../common/RecallDots';

interface BedCardProps {
  bed: Bed;
  onClick: () => void;
}

export function BedCard({ bed, onClick }: BedCardProps) {
  const [hovered, setHovered] = useState(false);
  const isReviewDue = bed.status === 'review due';

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-card)',
        padding: '24px 26px',
        border: `1px solid ${hovered ? 'var(--line-700)' : 'var(--line-500)'}`,
        cursor: 'pointer',
        transition: 'border-color 0.15s ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 17,
            fontWeight: 600,
            color: 'var(--ink-900)',
            lineHeight: 1.3,
          }}
        >
          {bed.title}
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            borderRadius: 'var(--radius-pill)',
            padding: '4px 10px',
            whiteSpace: 'nowrap',
            color: isReviewDue ? 'var(--accent-600)' : 'var(--ink-500)',
            background: isReviewDue ? 'var(--accent-tint)' : 'var(--fill-200)',
          }}
        >
          {bed.status}
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 6 }}>{bed.meta}</div>
      <div style={{ marginTop: 16 }}>
        <RecallDots dots={bed.dots} />
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 10 }}>{bed.footer}</div>
    </div>
  );
}
