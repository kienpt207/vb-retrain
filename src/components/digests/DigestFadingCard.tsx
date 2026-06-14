import { PetalMark } from '../common/PetalMark';
import { useApp } from '../../store/AppContext';

interface DigestFadingCardData {
  id: string;
  tag: string;
  title: string;
  body: string;
  btn: string;
  revivedTag: string;
}

interface DigestFadingCardProps {
  data: DigestFadingCardData;
}

export function DigestFadingCard({ data }: DigestFadingCardProps) {
  const { revived, revive } = useApp();
  const isRev = !!revived[data.id];

  return (
    <div style={{
      background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: '24px 28px',
      marginTop: 16, border: `1px solid ${isRev ? 'var(--line-700)' : 'var(--line-500)'}`,
      transition: 'border-color 0.5s ease', animation: isRev ? 'tended 1.1s ease' : undefined,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <PetalMark size={12} color={isRev ? 'var(--ink-500)' : 'var(--line-700)'} />
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: isRev ? 'var(--accent-600)' : 'var(--ink-500)' }}>
          {isRev ? data.revivedTag : data.tag}
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 600, color: 'var(--ink-900)', marginTop: 12, transition: 'opacity 0.5s ease', opacity: isRev ? 1 : 0.55 }}>
        {data.title}
      </div>
      <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-700)', margin: '8px 0 0' }}>
        {data.body}
      </p>
      <button onClick={() => !isRev && revive(data.id)} style={{ display: 'inline-block', fontSize: 13.5, fontWeight: 600, borderRadius: 'var(--radius-pill)', padding: '9px 20px', marginTop: 14, cursor: isRev ? 'default' : 'pointer', color: isRev ? 'var(--ink-500)' : 'var(--surface-card)', background: isRev ? 'var(--fill-200)' : 'var(--accent-600)', border: 'none', fontFamily: 'var(--font-body)', transition: 'background 0.15s ease, color 0.15s ease' }}>
        {isRev ? '✓ Reviewed' : data.btn}
      </button>
    </div>
  );
}
