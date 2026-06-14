import { useState } from 'react';
import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FEED_DATA } from '../data/feedData';
import { useApp } from '../store/AppContext';

export function FeedPage() {
  const navigate = useNavigate();
  const { saved, toggleSave } = useApp();

  return (
    <div style={{ padding: '40px 48px 60px' }}>
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 36,
          fontWeight: 700,
          color: 'var(--ink-900)',
          margin: 0,
        }}
      >
        Feed
      </h1>
      <p style={{ fontSize: 16, color: 'var(--ink-500)', margin: '10px 0 0' }}>
        New articles, news, and topics — matched to what's in your Library.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          marginTop: 30,
        }}
      >
        {FEED_DATA.map((article) => {
          const isSaved = !!saved[article.id];
          return (
            <FeedCard
              key={article.id}
              article={article}
              isSaved={isSaved}
              onSave={(e) => { e.stopPropagation(); toggleSave(article.id); }}
              onOpen={() => navigate(`/feed/${article.id}`)}
            />
          );
        })}
      </div>
    </div>
  );
}

interface FeedCardProps {
  article: (typeof FEED_DATA)[0];
  isSaved: boolean;
  onSave: (e: MouseEvent) => void;
  onOpen: () => void;
}

function FeedCard({ article, isSaved, onSave, onOpen }: FeedCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--surface-card)',
        border: `1px solid ${hovered ? 'var(--line-700)' : 'var(--line-500)'}`,
        borderRadius: 'var(--radius-card)',
        padding: '24px 26px',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'border-color 0.15s ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-500)' }}>
          {article.pub} · {article.date}
        </div>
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
      </div>

      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--ink-900)',
          marginTop: 12,
          lineHeight: 1.35,
        }}
      >
        {article.title}
      </div>

      <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-700)', margin: '10px 0 0' }}>
        {article.blurb}
      </p>

      <div style={{ fontSize: 12.5, fontStyle: 'italic', color: 'var(--ink-500)', marginTop: 12 }}>
        {article.why}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
        <button
          onClick={onSave}
          style={{
            fontSize: 13,
            fontWeight: 600,
            borderRadius: 'var(--radius-pill)',
            padding: '8px 18px',
            cursor: 'pointer',
            color: isSaved ? 'var(--ink-500)' : 'var(--surface-app)',
            background: isSaved ? 'var(--fill-200)' : 'var(--accent-600)',
            border: 'none',
            fontFamily: 'var(--font-body)',
            transition: 'background 0.15s ease, color 0.15s ease',
          }}
        >
          {isSaved ? '✓ Saved' : 'Save'}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onOpen(); }}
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
          Read →
        </button>
      </div>
    </div>
  );
}
