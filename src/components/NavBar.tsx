import { useNavigate, useLocation } from 'react-router-dom';
import { asset } from '../utils/asset';

const NAV_ITEMS = [
  { label: 'Overview', path: '/overview' },
  { label: 'Library', path: '/library' },
  { label: 'Feed', path: '/feed' },
  { label: 'Digests', path: '/digests' },
  { label: 'Ask', path: '/ask' },
];

export function NavBar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    if (path === '/feed') return pathname.startsWith('/feed');
    return pathname === path;
  };

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'var(--surface-app)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 48px',
        borderBottom: '1px solid var(--line-500)',
      }}
    >
      <button
        onClick={() => navigate('/overview')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          padding: 0,
        }}
        aria-label="Go to Overview"
      >
        <img
          src={asset('mindframe-mark-color.png')}
          alt=""
          width={30}
          height={30}
          style={{ display: 'block', objectFit: 'contain' }}
        />
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 21,
            fontWeight: 700,
            color: 'var(--ink-900)',
          }}
        >
          Retain
        </div>
      </button>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                fontSize: 14,
                fontWeight: active ? 600 : 500,
                color: active ? 'var(--surface-app)' : 'var(--ink-500)',
                background: active ? 'var(--accent-600)' : 'transparent',
                borderRadius: 'var(--radius-pill)',
                padding: '9px 18px',
                cursor: 'pointer',
                border: 'none',
                fontFamily: 'var(--font-body)',
                transition: 'background 0.15s ease, color 0.15s ease',
              }}
            >
              {item.label}
            </button>
          );
        })}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-circle)',
            background: 'var(--accent-600)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
            fontSize: 14,
            marginLeft: 10,
            flexShrink: 0,
          }}
          aria-label="User avatar"
        >
          L
        </div>
      </nav>
    </div>
  );
}
