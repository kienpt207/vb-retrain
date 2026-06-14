import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BEDS } from '../data/beds';
import { FADING_ITEMS } from '../data/fadingItems';
import { BedCard } from '../components/overview/BedCard';
import { FadingList } from '../components/overview/FadingList';
import { ImportChart } from '../components/overview/ImportChart';
import { useApp } from '../store/AppContext';

export function OverviewPage() {
  const navigate = useNavigate();
  const { revived, openAdd } = useApp();
  const [addHovered, setAddHovered] = useState(false);

  const wiltingCount = FADING_ITEMS.filter((it) => !revived[it.id]).length;
  const subtitle =
    wiltingCount > 0
      ? `${wiltingCount} items fading — the oldest is 47 days unreviewed.`
      : 'Everything is reviewed — nothing is fading right now.';

  const handleBedClick = (title: string) => {
    navigate('/library', { state: { filter: title } });
  };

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
        Overview
      </h1>
      <p style={{ fontSize: 16, color: 'var(--ink-500)', margin: '10px 0 0' }}>{subtitle}</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
          marginTop: 32,
        }}
      >
        {BEDS.map((bed) => (
          <BedCard key={bed.title} bed={bed} onClick={() => handleBedClick(bed.title)} />
        ))}
        <button
          onClick={openAdd}
          onMouseEnter={() => setAddHovered(true)}
          onMouseLeave={() => setAddHovered(false)}
          style={{
            border: '1.5px dashed var(--line-700)',
            borderRadius: 'var(--radius-card)',
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            cursor: 'pointer',
            background: addHovered ? 'var(--fill-200)' : 'transparent',
            transition: 'background 0.15s ease',
            fontFamily: 'var(--font-body)',
          }}
          aria-label="Add a new collection"
        >
          <div style={{ fontSize: 22, color: 'var(--ink-500)', lineHeight: 1 }}>+</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-500)' }}>New collection</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-500)' }}>PDFs, articles, notes</div>
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 470px',
          gap: 18,
          marginTop: 18,
          alignItems: 'start',
        }}
      >
        <ImportChart />
        <FadingList items={FADING_ITEMS} />
      </div>
    </div>
  );
}
