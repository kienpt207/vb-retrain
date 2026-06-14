import type { ReactNode } from 'react';
import type { ChatMessage } from '../../types';

interface ChatThreadProps {
  messages: ChatMessage[];
  emptyText?: ReactNode;
}

export function ChatThread({ messages, emptyText }: ChatThreadProps) {
  if (!messages.length) {
    return (
      <div style={{ textAlign: 'center', padding: '64px 20px' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 'var(--radius-circle)',
            background: 'var(--accent-tint)',
            color: 'var(--accent-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            margin: '0 auto',
          }}
        >
          ✦
        </div>
        {emptyText || (
          <>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--ink-900)',
                marginTop: 14,
              }}
            >
              Start a new conversation
            </div>
            <div style={{ fontSize: 14, color: 'var(--ink-500)', marginTop: 6, lineHeight: 1.6 }}>
              Ask anything about the collections in scope.<br />Answers are grounded only in your Library.
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      {messages.map((m, i) => {
        const isYou = m.role === 'you';
        return (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: isYou ? 'flex-end' : 'flex-start',
              marginTop: isYou ? 24 : 16,
            }}
          >
            <div
              style={
                isYou
                  ? {
                      background: 'var(--accent-600)',
                      color: 'var(--surface-app)',
                      borderRadius: '18px 18px 4px 18px',
                      padding: '14px 20px',
                      maxWidth: 480,
                      fontSize: 15,
                      lineHeight: 1.6,
                    }
                  : {
                      background: 'var(--surface-card)',
                      border: '1px solid var(--line-500)',
                      borderRadius: '18px 18px 18px 4px',
                      padding: '22px 26px',
                      maxWidth: 560,
                    }
              }
            >
              {isYou ? (
                <span>{m.text}</span>
              ) : (
                <div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--ink-700)', margin: 0 }}>
                    {m.text}
                  </p>
                  {m.sources && m.sources.length > 0 && (
                    <div
                      style={{
                        borderTop: '1px solid var(--line-500)',
                        marginTop: 16,
                        paddingTop: 14,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 7,
                      }}
                    >
                      {m.sources.map((src) => (
                        <div
                          key={src.n}
                          style={{
                            display: 'flex',
                            gap: 10,
                            alignItems: 'baseline',
                            fontSize: 12.5,
                            color: 'var(--ink-500)',
                          }}
                        >
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5,
                              background: 'var(--fill-200)',
                              borderRadius: 'var(--radius-pill)',
                              padding: '2px 9px',
                              fontSize: 11.5,
                              fontWeight: 700,
                              color: 'var(--accent-600)',
                            }}
                          >
                            ● {src.n}
                          </div>
                          <div style={{ flex: 1, color: 'var(--ink-900)' }}>{src.label}</div>
                          <button
                            style={{
                              fontWeight: 600,
                              color: 'var(--accent-600)',
                              cursor: 'pointer',
                              background: 'none',
                              border: 'none',
                              fontFamily: 'var(--font-body)',
                              padding: 0,
                              fontSize: 12.5,
                            }}
                          >
                            Open
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
