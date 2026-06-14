
interface ChatInputProps {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  placeholder?: string;
  compact?: boolean;
}

export function ChatInput({ value, onChange, onSend, placeholder, compact }: ChatInputProps) {
  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSend();
  };

  return (
    <div style={{ display: 'flex', gap: compact ? 8 : 12, alignItems: 'center' }}>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder={placeholder ?? 'Ask across your collections in scope…'}
        style={{
          flex: 1,
          background: 'var(--surface-card)',
          border: '1px solid var(--line-500)',
          borderRadius: 'var(--radius-pill)',
          padding: compact ? '10px 14px' : '15px 22px',
          fontFamily: 'var(--font-body)',
          fontSize: compact ? 13.5 : 14.5,
          color: 'var(--ink-900)',
        }}
        aria-label="Chat input"
      />
      <button
        onClick={onSend}
        style={{
          width: compact ? 38 : 50,
          height: compact ? 38 : 50,
          borderRadius: 'var(--radius-circle)',
          background: 'var(--accent-600)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--surface-app)',
          fontSize: compact ? 15 : 18,
          cursor: 'pointer',
          flexShrink: 0,
          border: 'none',
          fontFamily: 'var(--font-body)',
        }}
        aria-label="Send message"
      >
        →
      </button>
    </div>
  );
}
