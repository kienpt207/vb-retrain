import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LIBRARY_DATA } from '../data/libraryData';
import { useApp } from '../store/AppContext';
import type { LibraryItem } from '../types';
import { slugify } from '../utils/slugify';

function reviewDays(it: LibraryItem): number {
  if (it.isNew) return -1;
  const m = /(\d+)\s*d/.exec(it.reviewed || '');
  return m ? parseInt(m[1], 10) : 0;
}

export function LibraryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { libFilter, setFilter, openAdd, added } = useApp();

  useEffect(() => {
    const state = location.state as { filter?: string } | null;
    if (state?.filter) {
      setFilter(state.filter);
    }
  }, [location.state, setFilter]);

  const mergedGroups = LIBRARY_DATA.map((g) => ({
    name: g.name,
    count: g.count,
    items: g.items.slice(),
  }));

  const gmap: Record<string, (typeof mergedGroups)[0]> = {};
  mergedGroups.forEach((g) => { gmap[g.name] = g; });

  added.forEach((a) => {
    let g = gmap[a.collection];
    if (!g) {
      g = { name: a.collection, count: 0, items: [] };
      gmap[a.collection] = g;
      mergedGroups.push(g);
    }
    g.count += 1;
    g.items.unshift({
      title: a.title,
      source: a.typeLabel,
      reviewed: '',
      recall: null,
      fading: false,
      isNew: true,
    });
  });

  const allFilters = ['All'].concat(mergedGroups.map((g) => g.name));

  const visibleGroups = mergedGroups
    .filter((g) => libFilter === 'all' || g.name === libFilter)
    .map((g) => ({
      ...g,
      items: g.items
        .slice()
        .sort((a, b) => Number(b.fading) - Number(a.fading) || reviewDays(b) - reviewDays(a)),
    }));

  return (
    <div style={{ padding: '40px 48px 60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 36,
              fontWeight: 700,
              color: 'var(--ink-900)',
              margin: 0,
            }}
          >
            Library
          </h1>
          <p style={{ fontSize: 16, color: 'var(--ink-500)', margin: '10px 0 0' }}>
            All your knowledge, arranged by category · 93 items
          </p>
        </div>
        <button
          onClick={openAdd}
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
          + Add knowledge
        </button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 26, flexWrap: 'wrap' }}>
        {allFilters.map((f) => {
          const key = f === 'All' ? 'all' : f;
          const active = key === libFilter;
          return (
            <button
              key={f}
              onClick={() => setFilter(key)}
              style={{
                fontSize: 13,
                fontWeight: 600,
                borderRadius: 'var(--radius-pill)',
                padding: '7px 14px',
                cursor: 'pointer',
                color: active ? 'var(--surface-app)' : 'var(--ink-500)',
                background: active ? 'var(--accent-600)' : 'var(--fill-200)',
                border: 'none',
                fontFamily: 'var(--font-body)',
                transition: 'background 0.15s ease, color 0.15s ease',
              }}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 34, marginTop: 30 }}>
        {visibleGroups.map((g) => (
          <div key={g.name}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                borderBottom: '1px solid var(--line-500)',
                paddingBottom: 10,
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: 'var(--ink-900)' }}>
                {g.name}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-500)' }}>{g.count} items</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {g.items.map((it, i) => (
                <LibraryItemRow
                  key={`${it.title}-${i}`}
                  item={it}
                  onOpen={() => navigate(`/library/${slugify(it.title)}`)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LibraryItemRow({ item, onOpen }: { item: LibraryItem; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const dotColor = item.isNew ? 'var(--accent-600)' : item.fading ? 'var(--line-700)' : 'var(--accent-600)';
  const recallColor = item.isNew ? 'var(--accent-600)' : item.fading ? 'var(--ink-500)' : 'var(--ink-900)';

  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpen}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpen(); }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '15px 8px',
        borderBottom: '1px solid var(--fill-200)',
        borderRadius: 6,
        cursor: 'pointer',
        background: hovered ? 'var(--surface-app)' : 'transparent',
        transition: 'background 0.1s ease',
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: 'var(--radius-circle)',
          flexShrink: 0,
          background: dotColor,
        }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink-900)' }}>{item.title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 3 }}>
          {item.isNew
            ? `${item.source} · added just now`
            : `${item.source} · reviewed ${item.reviewed}`}
        </div>
      </div>
      <div style={{ fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap', color: recallColor }}>
        {item.isNew ? 'Just added' : `${item.recall}% recall`}
      </div>
    </div>
  );
}
