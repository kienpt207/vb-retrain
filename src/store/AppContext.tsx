import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
  INITIAL_STATE, initChat, handleSubmitAdd, handleSend, handleWaterAll, handleSelectConv,
} from './appHandlers';
import type { AppState, AddType } from './appHandlers';

export type { AddType };

interface AppContextValue extends AppState {
  toggleSave: (id: string) => void;
  openAdd: () => void;
  closeAdd: () => void;
  pickType: (t: NonNullable<AddType>) => void;
  submitAdd: () => void;
  addAnother: () => void;
  viewInLibraryCol: () => string;
  choose: (qId: string, idx: number) => void;
  revive: (id: string) => void;
  waterAll: () => void;
  removeScope: (name: string) => void;
  setScopes: (scopes: string[]) => void;
  send: () => void;
  setDraft: (v: string) => void;
  setFilter: (c: string) => void;
  selectConv: (id: string, navigateToAsk?: () => void) => void;
  newConv: () => void;
  togglePopup: () => void;
  setAddTitle: (v: string) => void;
  setAddCol: (v: string) => void;
  setAddNewCol: (v: string) => void;
  backToType: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  useEffect(() => {
    const patch = initChat(state);
    if (Object.keys(patch).length) setState((s) => ({ ...s, ...patch }));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSave = useCallback((id: string) => {
    setState((s) => ({ ...s, saved: { ...s.saved, [id]: !s.saved[id] } }));
  }, []);

  const openAdd = useCallback(() => {
    setState((s) => ({ ...s, addOpen: true, addStep: 1, addType: null, addTitle: '', addCol: '', addNewCol: '' }));
  }, []);

  const closeAdd = useCallback(() => setState((s) => ({ ...s, addOpen: false })), []);
  const pickType = useCallback((t: NonNullable<AddType>) => setState((s) => ({ ...s, addType: t, addStep: 2 })), []);
  const backToType = useCallback(() => setState((s) => ({ ...s, addStep: 1 })), []);

  const submitAdd = useCallback(() => {
    setState((s) => {
      const patch = handleSubmitAdd(s);
      return Object.keys(patch).length ? { ...s, ...patch } : s;
    });
  }, []);

  const addAnother = useCallback(() => {
    setState((s) => ({ ...s, addStep: 1, addType: null, addTitle: '', addCol: '', addNewCol: '' }));
  }, []);

  const viewInLibraryCol = useCallback(() => state.lastAdded ? state.lastAdded.col : 'all', [state.lastAdded]);

  const choose = useCallback((qId: string, idx: number) => {
    setState((s) => {
      if (s.revealed[qId] != null) return s;
      return { ...s, revealed: { ...s.revealed, [qId]: idx } };
    });
  }, []);

  const revive = useCallback((id: string) => {
    setState((s) => {
      if (s.revived[id]) return s;
      return { ...s, revived: { ...s.revived, [id]: true } };
    });
  }, []);

  const waterAll = useCallback(() => {
    setState((s) => ({ ...s, revived: handleWaterAll() }));
  }, []);

  const removeScope = useCallback((name: string) => {
    setState((s) => ({ ...s, scopes: s.scopes.filter((sc) => sc !== name) }));
  }, []);

  const setScopes = useCallback((scopes: string[]) => {
    setState((s) => ({ ...s, scopes }));
  }, []);

  const send = useCallback(() => {
    setState((s) => {
      const patch = handleSend(s);
      return Object.keys(patch).length ? { ...s, ...patch } : s;
    });
  }, []);

  const setDraft = useCallback((v: string) => setState((s) => ({ ...s, draft: v })), []);
  const setFilter = useCallback((c: string) => setState((s) => ({ ...s, libFilter: c })), []);

  const selectConv = useCallback((id: string, navigateToAsk?: () => void) => {
    const patch = handleSelectConv(id);
    if (Object.keys(patch).length) {
      setState((s) => ({ ...s, ...patch }));
      if (navigateToAsk) navigateToAsk();
    }
  }, []);

  const newConv = useCallback(() => setState((s) => ({ ...s, chat: [], activeConv: null, draft: '' })), []);
  const togglePopup = useCallback(() => setState((s) => ({ ...s, popupOpen: !s.popupOpen })), []);
  const setAddTitle = useCallback((v: string) => setState((s) => ({ ...s, addTitle: v })), []);
  const setAddCol = useCallback((v: string) => setState((s) => ({ ...s, addCol: v })), []);
  const setAddNewCol = useCallback((v: string) => setState((s) => ({ ...s, addNewCol: v })), []);

  return (
    <AppContext.Provider value={{
      ...state,
      toggleSave, openAdd, closeAdd, pickType, submitAdd, addAnother, viewInLibraryCol,
      choose, revive, waterAll, removeScope, setScopes, send, setDraft, setFilter,
      selectConv, newConv, togglePopup, setAddTitle, setAddCol, setAddNewCol, backToType,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
