import { LIBRARY_DATA } from '../../data/libraryData';
import type { AddType } from '../../store/AppContext';
import { asset } from '../../utils/asset';

interface Step2Props {
  addType: AddType;
  addTitle: string;
  addCol: string;
  addNewCol: string;
  canSubmit: boolean;
  onBackToType: () => void;
  onTitleChange: (v: string) => void;
  onColChange: (v: string) => void;
  onNewColChange: (v: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

const labelStyle = {
  fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' as const,
  color: 'var(--ink-500)', fontWeight: 700, marginTop: 20,
};

const inputStyle = {
  width: '100%', boxSizing: 'border-box' as const,
  border: '1px solid var(--line-500)', borderRadius: 'var(--radius-input)',
  padding: '12px 14px', fontFamily: 'var(--font-body)', fontSize: 14.5,
  color: 'var(--ink-900)', background: 'var(--surface-card)',
};

function SourceBody({ addType }: { addType: AddType }) {
  if (addType === 'pdf') {
    return (
      <div style={{ marginTop: 14, border: '1.5px dashed var(--line-700)', borderRadius: 'var(--radius-control)', padding: 22, textAlign: 'center', background: 'var(--surface-card)' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>Drop a PDF here</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 4 }}>or click to browse — up to 40 MB</div>
      </div>
    );
  }
  if (addType === 'url') {
    return <input placeholder="https://…" style={{ ...inputStyle, marginTop: 14 }} aria-label="URL" />;
  }
  if (addType === 'note') {
    return (
      <textarea placeholder="Write your note…" style={{ ...inputStyle, marginTop: 14, height: 92, resize: 'none', fontSize: 14.5 } as React.CSSProperties} aria-label="Note content" />
    );
  }
  if (addType === 'notion') {
    return (
      <>
        <ConnectedPanel icon="N" img={asset('notion.png')} title="Linh's Notion workspace" sub="Connected · 3 databases available" />
        <input placeholder="Paste a Notion page or database link" style={{ ...inputStyle, marginTop: 10, fontSize: 14 }} aria-label="Notion link" />
      </>
    );
  }
  if (addType === 'nb') {
    return (
      <>
        <ConnectedPanel icon="LM" img={asset('notebooklm.png')} title="NotebookLM · Google account" sub="Connected · 2 notebooks available" iconSmall />
        <input placeholder="Paste a NotebookLM notebook link" style={{ ...inputStyle, marginTop: 10, fontSize: 14 }} aria-label="NotebookLM link" />
      </>
    );
  }
  return null;
}

function ConnectedPanel({ icon, img, title, sub, iconSmall }: { icon: string; img?: string; title: string; sub: string; iconSmall?: boolean }) {
  return (
    <div style={{ marginTop: 14, border: '1px solid var(--line-500)', borderRadius: 'var(--radius-control)', padding: '14px 16px', background: 'var(--surface-card)', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--fill-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: iconSmall ? 11 : 14, fontWeight: 700, color: 'var(--ink-900)', flexShrink: 0, overflow: 'hidden' }}>
        {img ? <img src={img} alt="" width={20} height={20} style={{ objectFit: 'contain' }} /> : icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-900)' }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-500)', marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-600)', background: 'var(--accent-tint)', borderRadius: 'var(--radius-pill)', padding: '4px 11px' }}>Connected</div>
    </div>
  );
}

// Need React for textarea CSSProperties
import React from 'react';

export function AddKnowledgeStep2({ addType, addTitle, addCol, addNewCol, canSubmit, onBackToType, onTitleChange, onColChange, onNewColChange, onCancel, onSubmit }: Step2Props) {
  const isNewColActive = !!(addNewCol || '').trim();

  return (
    <div style={{ padding: '18px 26px 26px' }}>
      <button onClick={onBackToType} style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-600)', cursor: 'pointer', background: 'none', border: 'none', fontFamily: 'var(--font-body)', padding: 0 }}>
        ← Source type
      </button>

      <div style={labelStyle}>Title</div>
      <input value={addTitle} onChange={(e) => onTitleChange(e.target.value)} placeholder="e.g. The testing effect"
        style={{ ...inputStyle, marginTop: 8 }} aria-label="Knowledge title" />

      <SourceBody addType={addType} />

      <div style={labelStyle}>Add to collection</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        {LIBRARY_DATA.map((g) => {
          const isActive = addCol === g.name && !isNewColActive;
          return (
            <button key={g.name} onClick={() => onColChange(g.name)} style={{ fontSize: 13, fontWeight: 600, borderRadius: 'var(--radius-pill)', padding: '7px 14px', cursor: 'pointer', color: isActive ? 'var(--surface-app)' : 'var(--ink-500)', background: isActive ? 'var(--accent-600)' : 'var(--fill-200)', border: 'none', fontFamily: 'var(--font-body)', transition: 'background 0.15s ease, color 0.15s ease' }}>
              {g.name}
            </button>
          );
        })}
      </div>
      <input value={addNewCol} onChange={(e) => onNewColChange(e.target.value)} placeholder="…or name a new collection"
        style={{ ...inputStyle, marginTop: 10, fontSize: 14 }} aria-label="New collection name" />

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 24 }}>
        <button onClick={onCancel} style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-500)', background: 'var(--fill-200)', borderRadius: 'var(--radius-pill)', padding: '11px 22px', cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
          Cancel
        </button>
        <button onClick={canSubmit ? onSubmit : undefined} disabled={!canSubmit} aria-disabled={!canSubmit}
          style={{ fontSize: 14, fontWeight: 600, borderRadius: 'var(--radius-pill)', padding: '11px 24px', cursor: canSubmit ? 'pointer' : 'default', color: canSubmit ? 'var(--surface-app)' : 'var(--ink-400)', background: canSubmit ? 'var(--accent-600)' : 'var(--fill-200)', border: 'none', fontFamily: 'var(--font-body)', transition: 'background 0.15s ease, color 0.15s ease' }}>
          Add to Library
        </button>
      </div>
    </div>
  );
}
