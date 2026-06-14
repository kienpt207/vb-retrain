import { useRef, useEffect } from 'react';
import { useApp } from '../../store/AppContext';
import { ChatInput } from './ChatInput';
import { PopupChatBubble } from './PopupChatBubble';

export function AskPopup() {
  const { popupOpen, togglePopup, chat, draft, setDraft, send, newConv } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (popupOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [popupOpen, chat]);

  return (
    <>
      <button
        onClick={togglePopup}
        aria-label="Open Ask Retain chat"
        style={{
          position: 'fixed', right: 28, bottom: 28, width: 56, height: 56,
          borderRadius: 'var(--radius-circle)', background: 'var(--accent-600)',
          color: 'var(--surface-app)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 23, cursor: 'pointer',
          boxShadow: 'var(--shadow-fab)', zIndex: 55, border: 'none',
          fontFamily: 'var(--font-body)', transition: 'background 0.15s ease',
        }}
      >
        ✦
      </button>

      {popupOpen && (
        <div
          style={{
            position: 'fixed', right: 28, bottom: 96, width: 380,
            maxWidth: 'calc(100vw - 40px)', height: 520,
            maxHeight: 'calc(100vh - 130px)', background: 'var(--surface-app)',
            border: '1px solid var(--line-500)', borderRadius: 'var(--radius-modal)',
            boxShadow: 'var(--shadow-popup)', zIndex: 56, display: 'flex',
            flexDirection: 'column', overflow: 'hidden',
          }}
          role="dialog"
          aria-label="Ask Retain popup"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--line-500)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--ink-900)' }}>
              Ask Retain
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button onClick={newConv} style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent-600)', cursor: 'pointer', background: 'none', border: 'none', fontFamily: 'var(--font-body)', padding: 0 }}>
                + New
              </button>
              <button onClick={togglePopup} aria-label="Close popup" style={{ width: 26, height: 26, borderRadius: 'var(--radius-circle)', background: 'var(--fill-200)', color: 'var(--ink-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
                ×
              </button>
            </div>
          </div>

          <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {chat.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--ink-500)', fontSize: 13.5, padding: '36px 12px', lineHeight: 1.6 }}>
                Ask anything about your Library.<br />Answers are grounded only in your sources.
              </div>
            ) : (
              chat.map((m, i) => <PopupChatBubble key={i} message={m} />)
            )}
          </div>

          <div style={{ borderTop: '1px solid var(--line-500)', padding: '12px 14px' }}>
            <ChatInput value={draft} onChange={setDraft} onSend={send} placeholder="Ask…" compact />
          </div>
        </div>
      )}
    </>
  );
}
