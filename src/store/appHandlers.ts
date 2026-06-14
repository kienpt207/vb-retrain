/**
 * Pure handler functions extracted from AppContext to keep files focused.
 * These operate on the AppState and return partial state updates.
 */
import type { ChatMessage, AddedItem } from '../types';
import { HISTORY } from '../data/history';
import { FADING_ITEMS } from '../data/fadingItems';

export type AddStep = 1 | 2 | 3;
export type AddType = 'pdf' | 'url' | 'note' | 'notion' | 'nb' | null;

export interface LastAdded {
  title: string;
  col: string;
}

export interface AppState {
  saved: Record<string, boolean>;
  added: AddedItem[];
  addOpen: boolean;
  addStep: AddStep;
  addType: AddType;
  addTitle: string;
  addCol: string;
  addNewCol: string;
  lastAdded: LastAdded | null;
  revealed: Record<string, number>;
  revived: Record<string, boolean>;
  scopes: string[];
  draft: string;
  activeConv: string | null;
  popupOpen: boolean;
  chat: ChatMessage[];
  libFilter: string;
}

export const INITIAL_STATE: AppState = {
  saved: {},
  added: [],
  addOpen: false,
  addStep: 1,
  addType: null,
  addTitle: '',
  addCol: '',
  addNewCol: '',
  lastAdded: null,
  revealed: {},
  revived: {},
  scopes: ['Memory & Attention', 'Văn hóa & Lịch sử Việt Nam'],
  draft: '',
  activeConv: 'c1',
  popupOpen: false,
  chat: [],
  libFilter: 'all',
};

export function initChat(state: AppState): Partial<AppState> {
  if (!state.chat.length && state.activeConv) {
    const h = HISTORY.find((c) => c.id === state.activeConv);
    if (h) return { chat: [...h.messages] };
  }
  return {};
}

export function handleSubmitAdd(state: AppState): Partial<AppState> {
  const col = (state.addNewCol || '').trim() || state.addCol;
  const title = (state.addTitle || '').trim();
  if (!title || !col) return {};
  const labels: Record<string, string> = {
    pdf: 'PDF · uploaded', url: 'Article · from URL',
    note: 'Note', notion: 'Imported · Notion', nb: 'Imported · NotebookLM',
  };
  const entry: AddedItem = { collection: col, title, typeLabel: labels[state.addType || ''] || 'Note' };
  return { added: [...state.added, entry], lastAdded: { title, col }, addStep: 3 };
}

export function handleSend(state: AppState): Partial<AppState> {
  const d = (state.draft || '').trim();
  if (!d) return {};
  const reply: ChatMessage = {
    role: 'retain',
    text: 'Looking across the collections in scope, the closest passages agree: your sources favor spaced retrieval over re-reading, and your notes treat each review as raw material for writing. Open a source below to read the passage.',
    sources: [
      { n: '1', label: 'Make It Stick — ch. 4' },
      { n: '2', label: 'Your note — June 3' },
    ],
  };
  return { chat: [...state.chat, { role: 'you', text: d }, reply], draft: '' };
}

export function handleWaterAll(): Record<string, boolean> {
  const all: Record<string, boolean> = {};
  FADING_ITEMS.forEach((it) => { all[it.id] = true; });
  return all;
}

export function handleSelectConv(id: string): Partial<AppState> {
  const h = HISTORY.find((c) => c.id === id);
  if (h) return { chat: [...h.messages], activeConv: id, popupOpen: false };
  return {};
}
