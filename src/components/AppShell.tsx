import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { NavBar } from './NavBar';
import { AddKnowledgeModal } from './modals/AddKnowledgeModal';
import { AskPopup } from './ask/AskPopup';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation();
  const isAsk = pathname === '/ask';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--surface-app)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div
        style={{
          width: '80%',
          margin: '0 auto',
          background: 'var(--surface-app)',
          ...(isAsk
            ? { height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }
            : { minHeight: '100vh' }),
        }}
      >
        <NavBar />
        <main
          style={
            isAsk
              ? { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }
              : undefined
          }
        >
          {children}
        </main>
      </div>

      {/* Global overlays */}
      <AddKnowledgeModal />
      {!isAsk && <AskPopup />}
    </div>
  );
}
