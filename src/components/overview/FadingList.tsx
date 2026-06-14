import type { FadingItem } from '../../types';
import { PetalMark } from '../common/PetalMark';
import { useApp } from '../../store/AppContext';

interface FadingListProps {
  items: FadingItem[];
}

export function FadingList({ items }: FadingListProps) {
  const { revived, revive, waterAll } = useApp();
  const wiltingCount = items.filter((it) => !revived[it.id]).length;

  return (
    <div
      style={{
        background: 'var(--surface-card)',
        borderRadius: 'var(--radius-card)',
        padding: '26px 30px',
        border: '1px solid var(--line-500)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--ink-900)' }}>
          {wiltingCount > 0 ? 'Fading — longest unreviewed' : 'All reviewed'}
        </div>
        <button
          onClick={wiltingCount > 0 ? waterAll : undefined}
          style={{
            fontSize: 13,
            fontWeight: 600,
            cursor: wiltingCount > 0 ? 'pointer' : 'default',
            color: wiltingCount > 0 ? 'var(--accent-600)' : 'var(--ink-400)',
            background: 'none',
            border: 'none',
            fontFamily: 'var(--font-body)',
            padding: 0,
          }}
        >
          {wiltingCount > 0 ? 'Review all' : '✓ All reviewed'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
        {items.map((it) => {
          const isRev = !!revived[it.id];
          const op = isRev ? 1 : it.level;
          const diamondColor = isRev
            ? 'var(--ink-500)'
            : it.level < 0.5
            ? 'var(--line-700)'
            : 'var(--ink-400)';

          return (
            <div
              key={it.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '13px 10px',
                borderBottom: '1px solid var(--line-500)',
                borderRadius: 8,
                transition: 'opacity 0.5s ease',
                animation: isRev ? 'tended 1.1s ease' : undefined,
              }}
            >
              <PetalMark color={diamondColor} size={12} opacity={op} />
              <div
                style={{
                  flex: 1,
                  fontSize: 14,
                  color: 'var(--ink-900)',
                  opacity: op,
                  transition: 'opacity 0.5s ease',
                }}
              >
                {it.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-400)', whiteSpace: 'nowrap' }}>
                {isRev ? 'reviewed just now' : `${it.days}d`}
              </div>
              <button
                onClick={() => !isRev && revive(it.id)}
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  borderRadius: 'var(--radius-pill)',
                  padding: '6px 14px',
                  whiteSpace: 'nowrap',
                  cursor: isRev ? 'default' : 'pointer',
                  color: isRev ? 'var(--ink-500)' : 'var(--accent-600)',
                  background: 'var(--fill-200)',
                  border: 'none',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {isRev ? '✓ Reviewed' : 'Review'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
