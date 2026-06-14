export interface Bed {
  title: string;
  status: string;
  meta: string;
  footer: string;
  dots: string[];
}

export interface FadingItem {
  id: string;
  title: string;
  days: number;
  level: number;
}

export interface DigestCard {
  id: string;
  tag: string;
  title: string;
  body: string;
  btn: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface LibraryItem {
  title: string;
  source: string;
  reviewed: string;
  recall: number | null;
  fading: boolean;
  isNew?: boolean;
}

export interface LibraryGroup {
  name: string;
  count: number;
  items: LibraryItem[];
}

export interface FeedArticle {
  id: string;
  pub: string;
  date: string;
  relatedTo: string;
  title: string;
  blurb: string;
  why: string;
  body: string[];
}

export interface ChatSource {
  n: string;
  label: string;
}

export interface ChatMessage {
  role: 'you' | 'retain';
  text: string;
  sources?: ChatSource[];
}

export interface Conversation {
  id: string;
  title: string;
  when: string;
  preview: string;
  messages: ChatMessage[];
}

export interface AddedItem {
  collection: string;
  title: string;
  typeLabel: string;
}
