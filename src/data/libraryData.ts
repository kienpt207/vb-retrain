import type { LibraryGroup } from '../types';

export const LIBRARY_DATA: LibraryGroup[] = [
  {
    name: 'The Craft of the Essay',
    count: 31,
    items: [
      { title: "Orwell's six rules for writers", source: 'PDF · Politics and the English Language', reviewed: '29d ago', recall: 71, fading: false },
      { title: 'Didion — On Keeping a Notebook', source: 'Article · Slouching Towards Bethlehem', reviewed: '12d ago', recall: 88, fading: false },
      { title: 'The lede and the nut graf', source: 'Note · craft', reviewed: '5d ago', recall: 92, fading: false },
      { title: "Show, don't tell — and when to ignore it", source: 'Article', reviewed: '18d ago', recall: 80, fading: false },
    ],
  },
  {
    name: 'Memory & Attention',
    count: 24,
    items: [
      { title: 'The generation effect', source: 'PDF · Make It Stick, ch. 4', reviewed: '47d ago', recall: 18, fading: true },
      { title: 'Ebbinghaus & the savings method', source: 'Article · forgetting curve', reviewed: '38d ago', recall: 33, fading: true },
      { title: 'Storage vs. retrieval strength', source: 'Paper · R. Bjork', reviewed: '9d ago', recall: 84, fading: false },
      { title: 'Spaced repetition intervals', source: 'Note · review schedule', reviewed: '3d ago', recall: 90, fading: false },
    ],
  },
  {
    name: 'Văn hóa & Lịch sử Việt Nam',
    count: 17,
    items: [
      { title: 'Tết Mậu Thân 1968 — bối cảnh truyền thông', source: 'PDF · báo chí & ký ức', reviewed: '41d ago', recall: 26, fading: true },
      { title: 'Báo Tết Sài Gòn trước 1975', source: 'Lưu trữ cá nhân', reviewed: '22d ago', recall: 64, fading: false },
      { title: 'Chữ Quốc ngữ và báo chí đầu thế kỷ 20', source: 'Bài viết · Tia Sáng', reviewed: '15d ago', recall: 77, fading: false },
    ],
  },
  {
    name: 'Behavioral Economics',
    count: 12,
    items: [
      { title: 'Loss aversion vs. the endowment effect', source: 'Note · Misbehaving', reviewed: '33d ago', recall: 42, fading: true },
      { title: 'Prospect theory — the basics', source: 'Paper · Kahneman & Tversky', reviewed: '19d ago', recall: 73, fading: false },
      { title: 'Anchoring in negotiations', source: 'Article', reviewed: '8d ago', recall: 86, fading: false },
    ],
  },
  {
    name: 'Climate & Energy',
    count: 9,
    items: [
      { title: 'Levelized cost of solar, 2026', source: 'Report · IEA', reviewed: '11d ago', recall: 79, fading: false },
      { title: 'Long-duration grid storage', source: 'Article', reviewed: '21d ago', recall: 68, fading: false },
    ],
  },
];
