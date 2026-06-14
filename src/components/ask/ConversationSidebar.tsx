import { HISTORY } from '../../data/history';
import { useApp } from '../../store/AppContext';

interface ConversationSidebarProps {
  onSelectConv: (id: string) => void;
}

export function ConversationSidebar({ onSelectConv }: ConversationSidebarProps) {
  const { activeConv, newConv } = useApp();

  return (
    <div style={{ width: 234, flexShrink: 0, display: 'flex', flexDirection: 'column' }}>
      <button onClick={newConv} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--surface-app)', background: 'var(--accent-600)', borderRadius: 'var(--radius-control)', padding: '11px 16px', cursor: 'pointer', textAlign: 'center', border: 'none', fontFamily: 'var(--font-body)', transition: 'background 0.15s ease' }}>
        + New conversation
      </button>

      <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-500)', fontWeight: 700, marginTop: 24 }}>
        Recent
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
        {HISTORY.map((c) => {
          const isActive = activeConv === c.id;
          return (
            <button key={c.id} onClick={() => onSelectConv(c.id)} style={{ border: `1px solid ${isActive ? 'var(--accent-600)' : 'var(--line-500)'}`, background: isActive ? 'var(--accent-tint)' : 'var(--surface-card)', borderRadius: 'var(--radius-control)', padding: '11px 14px', cursor: 'pointer', width: '100%', boxSizing: 'border-box', textAlign: 'left', fontFamily: 'var(--font-body)', transition: 'border-color 0.15s ease, background 0.15s ease' }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-500)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.preview}
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-400)', marginTop: 6 }}>{c.when}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
