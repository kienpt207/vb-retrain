import { useApp } from '../../store/AppContext';

export function ScopeChips() {
  const { scopes, removeScope } = useApp();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
      <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>Scope:</div>
      {scopes.length > 0 ? (
        scopes.map((name) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-card)', border: '1px solid var(--line-500)', borderRadius: 'var(--radius-pill)', padding: '6px 8px 6px 14px' }}>
            <div style={{ width: 9, height: 9, borderRadius: '0 50% 0 50%', transform: 'rotate(45deg)', background: 'var(--ink-500)' }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)' }}>{name}</span>
            <button onClick={() => removeScope(name)} aria-label={`Remove ${name} scope`} style={{ width: 18, height: 18, borderRadius: 'var(--radius-circle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--ink-500)', cursor: 'pointer', background: 'var(--fill-200)', border: 'none', fontFamily: 'var(--font-body)' }}>
              ×
            </button>
          </div>
        ))
      ) : (
        <span style={{ fontSize: 13, fontStyle: 'italic', color: 'var(--ink-400)' }}>
          all collections (none selected)
        </span>
      )}
    </div>
  );
}
