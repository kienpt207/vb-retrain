import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LIBRARY_DATA } from '../data/libraryData';
import { useApp } from '../store/AppContext';
import type { LibraryItem } from '../types';
import { slugify } from '../utils/slugify';

const K_SUMMARIES: Record<string, string> = {
  "Orwell's six rules for writers":
    "Six rules for clear prose, capped by a seventh that overrides them all: break any rule sooner than say anything outright barbarous. Judgment before dogma.",
  "Didion — On Keeping a Notebook":
    "The notebook isn't a record of what happened but of how it felt to be there — 'how it felt to me.' Keep it for yourself, not for accuracy.",
  "The lede and the nut graf":
    "The lede earns attention; the nut graf tells the reader why the piece exists. Most drafts bury the second and over-polish the first.",
  "Show, don't tell — and when to ignore it":
    "Concrete scene beats summary — until pace demands otherwise. Telling is a tool for compression, not a failure of craft.",
  "The generation effect":
    "Producing an answer yourself — rather than re-reading it — is what burns it into memory. The effort of retrieval is the mechanism, not a side effect.",
  "Ebbinghaus & the savings method":
    "Relearning is faster than first learning; the time saved is Ebbinghaus's measure of what memory silently kept. Forgetting is rarely total.",
  "Storage vs. retrieval strength":
    "Bjork's distinction: how well something is learned (storage) is separate from how easily it comes to mind now (retrieval). Highlights feel familiar yet stay unproducible.",
  "Spaced repetition intervals":
    "Reviewing just as forgetting begins yields the largest gains. Each successful recall stretches the next interval.",
  "Tết Mậu Thân 1968 — bối cảnh truyền thông":
    "Cuộc tổng tiến công được tường thuật gần như trực tiếp trên truyền hình Mỹ — lần đầu một cuộc chiến diễn ra trong phòng khách, và dư luận đổi chiều trước cả chiến trường.",
  "Báo Tết Sài Gòn trước 1975":
    "Báo Tết là một thể loại riêng: vừa lưu giữ vừa biên tập ký ức về một năm vừa qua, định hình cách cộng đồng nhớ về chính mình.",
  "Chữ Quốc ngữ và báo chí đầu thế kỷ 20":
    "Sự lan rộng của chữ Quốc ngữ gắn liền với báo chí — phương tiện vừa phổ biến chữ viết mới, vừa hình thành một công chúng đọc hiện đại.",
  "Loss aversion vs. the endowment effect":
    "We feel losses more sharply than equal gains (loss aversion); once we own something, we value it more (endowment). Related, but not identical, asymmetries.",
  "Prospect theory — the basics":
    "People weigh gains and losses from a reference point, not absolute wealth — and overweight small probabilities. The shape of the value function explains everyday risk.",
  "Anchoring in negotiations":
    "The first number stated quietly sets the gravitational center of the whole negotiation, even when both sides know it's arbitrary.",
  "Levelized cost of solar, 2026":
    "Solar's levelized cost continues to fall below most alternatives — shifting the binding constraint on clean grids from generation to storage.",
  "Long-duration grid storage":
    "Beyond a few hours, lithium-ion struggles economically. Bridging multi-day lulls calls for different chemistries — the 100-hour gap is the grid's next bottleneck.",
};

function deriveStatus(item: LibraryItem): string {
  if (item.isNew) return 'New';
  if (item.fading) return 'Fading';
  if ((item.recall ?? 0) >= 80) return 'Strong';
  return 'Steady';
}

export function KnowledgeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { added, setScopes } = useApp();

  // Build merged library groups (base + added items) identical to LibraryPage
  const mergedGroups = LIBRARY_DATA.map((g) => ({
    name: g.name,
    items: g.items.slice() as LibraryItem[],
  }));

  const gmap: Record<string, (typeof mergedGroups)[0]> = {};
  mergedGroups.forEach((g) => { gmap[g.name] = g; });

  added.forEach((a) => {
    let g = gmap[a.collection];
    if (!g) {
      g = { name: a.collection, items: [] };
      gmap[a.collection] = g;
      mergedGroups.push(g);
    }
    g.items.unshift({
      title: a.title,
      source: a.typeLabel,
      reviewed: '',
      recall: null,
      fading: false,
      isNew: true,
    });
  });

  // Find item by slug
  let foundItem: LibraryItem | null = null;
  let foundCollection = '';
  for (const g of mergedGroups) {
    for (const it of g.items) {
      if (slugify(it.title) === slug) {
        foundItem = it;
        foundCollection = g.name;
        break;
      }
    }
    if (foundItem) break;
  }

  // Redirect to /library if slug not matched
  useEffect(() => {
    if (!foundItem) {
      navigate('/library', { replace: true });
    }
  }, [foundItem, navigate]);

  if (!foundItem) return null;

  const item = foundItem;
  const collection = foundCollection;
  const isNew = !!item.isNew;
  const fading = !!item.fading;
  const pct = isNew ? 0 : (item.recall ?? 0);
  const status = deriveStatus(item);
  const attn = isNew || fading;

  const meterColor = fading
    ? 'var(--line-700)'
    : pct >= 80
    ? 'var(--accent-600)'
    : 'var(--accent-400)';

  const meterWidth = isNew ? 4 : pct;

  const nextReview = isNew
    ? 'Scheduled for its first review tomorrow.'
    : fading
    ? 'Overdue — a quick review is recommended now.'
    : `On track · next review in ${pct >= 85 ? 14 : 7} days.`;

  const summary =
    K_SUMMARIES[item.title] || `A saved item in your ${collection} collection.`;

  const metaLine = isNew
    ? `${item.source} · added just now`
    : `${item.source} · reviewed ${item.reviewed}`;

  const recallLabel = isNew ? 'Not yet reviewed' : `${pct}% recall`;

  function handleReviewNow() {
    navigate('/digests');
  }

  function handleAskAbout() {
    setScopes([collection]);
    navigate('/ask');
  }

  return (
    <div style={{ padding: '40px 48px 60px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        {/* Back link */}
        <button
          onClick={() => navigate('/library')}
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--accent-600)',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontFamily: 'var(--font-body)',
            padding: 0,
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-700)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-600)';
          }}
          aria-label="Back to Library"
        >
          ← Back to Library
        </button>

        {/* Status pill + collection */}
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 22 }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              borderRadius: 'var(--radius-pill)',
              padding: '5px 12px',
              whiteSpace: 'nowrap',
              color: attn ? 'var(--accent-600)' : 'var(--ink-500)',
              background: attn ? 'var(--accent-tint)' : 'var(--fill-200)',
            }}
          >
            {status}
          </div>
          <div
            style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-500)' }}
          >
            {collection}
          </div>
        </div>

        {/* Title */}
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
          {item.title}
        </h1>

        {/* Meta line */}
        <div
          style={{
            fontSize: 13.5,
            color: 'var(--ink-500)',
            marginTop: 10,
          }}
        >
          {metaLine}
        </div>

        {/* Recall strength card */}
        <div
          style={{
            background: 'var(--surface-card)',
            border: '1px solid var(--line-500)',
            borderRadius: 14,
            padding: '22px 26px',
            marginTop: 24,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-500)',
                fontWeight: 700,
              }}
            >
              Recall strength
            </div>
            <div
              style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)' }}
            >
              {recallLabel}
            </div>
          </div>
          <div
            style={{
              height: 10,
              background: 'var(--fill-200)',
              borderRadius: 'var(--radius-pill)',
              marginTop: 12,
            }}
          >
            <div
              style={{
                width: `${meterWidth}%`,
                height: 10,
                borderRadius: 'var(--radius-pill)',
                background: meterColor,
              }}
            />
          </div>
          <div
            style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 12 }}
          >
            {nextReview}
          </div>
        </div>

        {/* Saved summary */}
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--ink-500)',
            fontWeight: 700,
            marginTop: 28,
          }}
        >
          Your saved summary
        </div>
        <p
          style={{
            fontSize: 16.5,
            lineHeight: 1.78,
            color: 'var(--ink-700)',
            margin: '12px 0 0',
          }}
        >
          {summary}
        </p>

        {/* Action row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginTop: 28,
            borderTop: '1px solid var(--line-500)',
            paddingTop: 22,
          }}
        >
          <button
            onClick={handleReviewNow}
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--surface-app)',
              background: 'var(--accent-600)',
              borderRadius: 'var(--radius-pill)',
              padding: '11px 22px',
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'var(--font-body)',
              transition: 'background 0.15s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                'var(--accent-700)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                'var(--accent-600)';
            }}
            aria-label="Review now"
          >
            Review now
          </button>
          <button
            onClick={handleAskAbout}
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--accent-600)',
              cursor: 'pointer',
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-body)',
              padding: 0,
            }}
            aria-label="Ask about this"
          >
            Ask about this →
          </button>
          <button
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: 'var(--ink-500)',
              cursor: 'default',
              background: 'none',
              border: 'none',
              fontFamily: 'var(--font-body)',
              padding: 0,
            }}
            aria-label="Open source"
          >
            Open source
          </button>
        </div>
      </div>
    </div>
  );
}
