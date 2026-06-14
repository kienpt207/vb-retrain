import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { AddType } from '../../store/AppContext';
import { asset } from '../../utils/asset';

interface SourceOption {
  type: NonNullable<AddType>;
  icon: string;
  label: string;
  sub: string;
  iconStyle?: CSSProperties;
  img?: string;
}

const SOURCE_OPTIONS: SourceOption[] = [
  { type: 'pdf', icon: 'PDF', label: 'Upload a PDF', sub: 'A paper, book chapter, or saved article' },
  { type: 'url', icon: 'URL', label: 'Add from a URL', sub: 'Paste a link to an article or post' },
  { type: 'note', icon: '✎', label: 'Write a note', sub: 'Jot an idea or summary in your own words' },
];

const IMPORT_OPTIONS: SourceOption[] = [
  { type: 'notion', icon: 'N', img: asset('notion.png'), label: 'Import from Notion', sub: 'Pull pages and databases from your workspace' },
  { type: 'nb', icon: 'LM', img: asset('notebooklm.png'), label: 'Import from NotebookLM', sub: 'Bring in notebooks and their sources' },
];

function SourceRow({ opt, onPick }: { opt: SourceOption; onPick: (t: NonNullable<AddType>) => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={() => onPick(opt.type)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        border: `1px solid ${hovered ? 'var(--accent-600)' : 'var(--line-500)'}`,
        background: hovered ? 'var(--accent-tint)' : 'var(--surface-card)',
        borderRadius: 'var(--radius-control)', padding: '16px 18px',
        cursor: 'pointer', transition: 'border-color 0.15s ease, background 0.15s ease',
        fontFamily: 'var(--font-body)', textAlign: 'left', width: '100%',
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10, background: 'var(--fill-200)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: (opt.iconStyle?.fontSize as number) ?? 11, fontWeight: 700,
        color: opt.iconStyle?.color ?? 'var(--ink-500)', flexShrink: 0, overflow: 'hidden',
      }}>
        {opt.img ? (
          <img src={opt.img} alt="" width={24} height={24} style={{ objectFit: 'contain' }} />
        ) : (
          opt.icon
        )}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink-900)' }}>{opt.label}</div>
        <div style={{ fontSize: 13, color: 'var(--ink-500)', marginTop: 2 }}>{opt.sub}</div>
      </div>
      <div style={{ color: 'var(--ink-400)', fontSize: 18 }}>→</div>
    </button>
  );
}

interface Step1Props {
  onPick: (t: NonNullable<AddType>) => void;
}

export function AddKnowledgeStep1({ onPick }: Step1Props) {
  return (
    <div style={{ padding: '22px 26px 26px' }}>
      <div style={{ fontSize: 13, color: 'var(--ink-500)', marginBottom: 16 }}>What would you like to add?</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {SOURCE_OPTIONS.map((opt) => (
          <SourceRow key={opt.type} opt={opt} onPick={onPick} />
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line-500)' }} />
          <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-400)', fontWeight: 700 }}>
            Or import from
          </div>
          <div style={{ flex: 1, height: 1, background: 'var(--line-500)' }} />
        </div>
        {IMPORT_OPTIONS.map((opt) => (
          <SourceRow key={opt.type} opt={opt} onPick={onPick} />
        ))}
      </div>
    </div>
  );
}
