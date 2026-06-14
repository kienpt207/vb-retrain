import { useParams, useNavigate } from 'react-router-dom';
import { FEED_DATA } from '../data/feedData';
import { useApp } from '../store/AppContext';

export function FeedArticlePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { saved, toggleSave } = useApp();

  const article = FEED_DATA.find((a) => a.id === id);

  if (!article) {
    return (
      <div style={{ padding: '40px 48px', textAlign: 'center', color: 'var(--ink-500)' }}>
        Article not found.{' '}
        <button
          onClick={() => navigate('/feed')}
          style={{ color: 'var(--accent-600)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}
        >
          Back to Feed
        </button>
      </div>
    );
  }

  const isSaved = !!saved[article.id];

  return (
    <div style={{ padding: '40px 48px 60px' }}>
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <button
          onClick={() => navigate('/feed')}
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--accent-600)',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontFamily: 'var(--font-body)',
            padding: 0,
          }}
        >
          ← Back to Feed
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 22 }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              letterSpacing: '0.03em',
              color: 'var(--accent-600)',
              background: 'var(--accent-tint)',
              borderRadius: 'var(--radius-pill)',
              padding: '4px 11px',
              whiteSpace: 'nowrap',
            }}
          >
            {article.relatedTo}
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-500)' }}>
            {article.pub} · {article.date}
          </div>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--ink-900)',
            margin: '14px 0 0',
            lineHeight: 1.25,
          }}
        >
          {article.title}
        </h1>

        <div
          style={{
            fontSize: 13.5,
            color: 'var(--ink-500)',
            fontStyle: 'italic',
            marginTop: 14,
            borderBottom: '1px solid var(--line-500)',
            paddingBottom: 20,
          }}
        >
          {article.why}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
          {article.body.map((para, i) => (
            <p key={i} style={{ fontSize: 16.5, lineHeight: 1.78, color: 'var(--ink-700)', margin: 0 }}>
              {para}
            </p>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginTop: 30,
            borderTop: '1px solid var(--line-500)',
            paddingTop: 22,
          }}
        >
          <button
            onClick={() => toggleSave(article.id)}
            style={{
              fontSize: 13,
              fontWeight: 600,
              borderRadius: 'var(--radius-pill)',
              padding: '9px 20px',
              cursor: 'pointer',
              color: isSaved ? 'var(--ink-500)' : 'var(--surface-app)',
              background: isSaved ? 'var(--fill-200)' : 'var(--accent-600)',
              border: 'none',
              fontFamily: 'var(--font-body)',
              transition: 'background 0.15s ease, color 0.15s ease',
            }}
          >
            {isSaved ? '✓ Saved' : `Save to ${article.relatedTo}`}
          </button>
          <button
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: 'var(--accent-600)',
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-body)',
              padding: 0,
            }}
          >
            Read original →
          </button>
        </div>
      </div>
    </div>
  );
}
