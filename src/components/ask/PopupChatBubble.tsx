import type { ChatMessage } from '../../types';

interface PopupChatBubbleProps {
  message: ChatMessage;
}

export function PopupChatBubble({ message: m }: PopupChatBubbleProps) {
  const isYou = m.role === 'you';
  return (
    <div style={{ display: 'flex', justifyContent: isYou ? 'flex-end' : 'flex-start' }}>
      <div style={isYou ? {
        background: 'var(--accent-600)', color: 'var(--surface-app)',
        borderRadius: '14px 14px 4px 14px', padding: '9px 13px',
        maxWidth: '82%', fontSize: 13.5, lineHeight: 1.5,
      } : {
        background: 'var(--surface-card)', border: '1px solid var(--line-500)',
        color: 'var(--ink-700)', borderRadius: '14px 14px 14px 4px',
        padding: '9px 13px', maxWidth: '88%', fontSize: 13.5, lineHeight: 1.55,
      }}>
        {m.text}
      </div>
    </div>
  );
}
