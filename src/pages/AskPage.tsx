import { useNavigate } from 'react-router-dom';
import { ChatThread } from '../components/ask/ChatThread';
import { ChatInput } from '../components/ask/ChatInput';
import { ConversationSidebar } from '../components/ask/ConversationSidebar';
import { ScopeChips } from '../components/ask/ScopeChips';
import { useApp } from '../store/AppContext';

export function AskPage() {
  const navigate = useNavigate();
  const { chat, draft, setDraft, send, selectConv } = useApp();

  const handleSelectConv = (id: string) => {
    selectConv(id, () => navigate('/ask'));
  };

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: '6px 0 0' }}>
      <div style={{ display: 'flex', gap: 28, maxWidth: 1060, width: '100%', margin: '0 auto', padding: '24px 48px 28px', flex: 1, minHeight: 0 }}>
        <ConversationSidebar onSelectConv={handleSelectConv} />

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--ink-900)', margin: 0, flexShrink: 0 }}>
            Ask
          </h1>

          <div style={{ flexShrink: 0 }}>
            <ScopeChips />
          </div>

          <div style={{ marginTop: 18, flex: 1, minHeight: 0, overflowY: 'auto' }}>
            <ChatThread messages={chat} />
          </div>

          <div style={{ marginTop: 16, flexShrink: 0 }}>
            <ChatInput value={draft} onChange={setDraft} onSend={send} />
          </div>
        </div>
      </div>
    </div>
  );
}
