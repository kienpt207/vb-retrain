interface Step3Props {
  title: string;
  col: string;
  onAddAnother: () => void;
  onViewInLibrary: () => void;
}

export function AddKnowledgeStep3({ title, col, onAddAnother, onViewInLibrary }: Step3Props) {
  return (
    <div style={{ padding: '16px 26px 30px', textAlign: 'center' }}>
      <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-circle)', background: 'var(--accent-tint)', color: 'var(--accent-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, margin: '8px auto 0' }}>
        ✓
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--ink-900)', marginTop: 16 }}>
        Added to your Library
      </div>
      <div style={{ fontSize: 14.5, color: 'var(--ink-700)', marginTop: 8, lineHeight: 1.6 }}>
        "{title}" is now in <b style={{ color: 'var(--ink-900)' }}>{col}</b>. It'll appear on your spaced-review schedule and in your next recap.
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 22 }}>
        <button onClick={onAddAnother} style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-500)', background: 'var(--fill-200)', borderRadius: 'var(--radius-pill)', padding: '11px 22px', cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
          Add another
        </button>
        <button onClick={onViewInLibrary} style={{ fontSize: 14, fontWeight: 600, color: 'var(--surface-app)', background: 'var(--accent-600)', borderRadius: 'var(--radius-pill)', padding: '11px 22px', cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
          View in Library
        </button>
      </div>
    </div>
  );
}
