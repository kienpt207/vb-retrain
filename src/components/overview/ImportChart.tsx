import { MeterBar } from '../common/MeterBar';

const MONTHS = [
  { label: 'Jan', segs: [6, 6, 6, 8, 10] },
  { label: 'Feb', segs: [6, 8, 6, 10, 12] },
  { label: 'Mar', segs: [8, 8, 8, 12, 14] },
  { label: 'Apr', segs: [8, 8, 10, 14, 16] },
  { label: 'May', segs: [8, 10, 12, 16, 18] },
  { label: 'Jun', segs: [8, 10, 14, 18, 22] },
];

const SEG_COLORS = [
  'var(--line-700)',
  'var(--ink-400)',
  'var(--accent-steel)',
  'var(--accent-400)',
  'var(--accent-600)',
];

const LEGEND = [
  { color: 'var(--accent-600)', label: 'The Craft of the Essay' },
  { color: 'var(--accent-400)', label: 'Memory & Attention' },
  { color: 'var(--accent-steel)', label: 'Văn hóa & Lịch sử VN' },
  { color: 'var(--ink-400)', label: 'Behavioral Economics' },
  { color: 'var(--line-700)', label: 'Climate & Energy' },
];

const CATEGORY_METERS = [
  { label: 'The Craft of the Essay', count: 31, width: '100%', color: 'var(--accent-600)' },
  { label: 'Memory & Attention', count: 24, width: '77%', color: 'var(--accent-400)' },
  { label: 'Văn hóa & Lịch sử Việt Nam', count: 17, width: '55%', color: 'var(--accent-steel)' },
  { label: 'Behavioral Economics', count: 12, width: '39%', color: 'var(--ink-400)' },
  { label: 'Climate & Energy', count: 9, width: '29%', color: 'var(--line-700)' },
];

export function ImportChart() {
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
          Knowledge import trends
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>items added per month, by category</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, height: 168, marginTop: 22 }}>
        {MONTHS.map((m, mi) => (
          <div
            key={m.label}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              gap: 2,
              height: '100%',
            }}
          >
            {m.segs.map((h, si) => (
              <div
                key={si}
                style={{
                  height: h,
                  background: SEG_COLORS[si],
                  borderRadius: si === m.segs.length - 1 ? '5px 5px 0 0' : undefined,
                }}
              />
            ))}
            <div
              style={{
                fontSize: 11,
                color: mi === 5 ? 'var(--accent-600)' : 'var(--ink-400)',
                fontWeight: mi === 5 ? 600 : 400,
                textAlign: 'center',
                marginTop: 8,
              }}
            >
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 16px', marginTop: 18 }}>
        {LEGEND.map((l) => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
            <div style={{ fontSize: 12, color: 'var(--ink-500)' }}>{l.label}</div>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: 'var(--line-500)', margin: '24px 0' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--ink-900)' }}>
          Knowledge by category
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>93 items across 5 categories</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18 }}>
        {CATEGORY_METERS.map((m) => (
          <MeterBar key={m.label} label={m.label} count={m.count} width={m.width} color={m.color} />
        ))}
      </div>
    </div>
  );
}
