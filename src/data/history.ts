import type { Conversation } from '../types';

export const HISTORY: Conversation[] = [
  {
    id: 'c1',
    title: 'Spacing vs. cramming',
    when: 'Today',
    preview: 'Why does spacing work better than cramming?',
    messages: [
      { role: 'you', text: 'Why does spacing work better than cramming, according to my sources?' },
      {
        role: 'retain',
        text: 'Your sources give two reinforcing answers. The cognitive one: letting an idea fade slightly before retrieving it makes retrieval harder — and that difficulty is what consolidates the memory. Cramming feels fluent, but fluency predicts retention poorly. And from your own note: spacing turns review into writing material — re-meeting an idea weeks later, you meet it as a slightly different writer.',
        sources: [
          { n: '1', label: 'Make It Stick — ch. 4, p. 81' },
          { n: '2', label: '"The Testing Effect" — R. Bjork' },
          { n: '3', label: 'Your note — "Drafting from memory", June 3' },
        ],
      },
      { role: 'you', text: 'Các nguồn của tôi nói gì về ký ức tập thể?' },
      {
        role: 'retain',
        text: 'Hai nguồn trong bộ sưu tập của bạn xem ký ức tập thể như một quá trình biên tập liên tục — không phải kho lưu trữ tĩnh. Báo chí chọn điều gì được nhắc lại, và mỗi lần nhắc lại định hình lại chính sự kiện.',
        sources: [
          { n: '1', label: '"Báo chí và ký ức tập thể", Tia Sáng' },
        ],
      },
    ],
  },
  {
    id: 'c2',
    title: 'The generation effect',
    when: 'Yesterday',
    preview: 'What is the generation effect?',
    messages: [
      { role: 'you', text: 'What is the generation effect?' },
      {
        role: 'retain',
        text: 'Across your sources, the generation effect is the finding that information you produce yourself — by recalling it or working it out — is remembered far better than the same information simply re-read. It is why drafting an answer from memory beats re-reading the passage.',
        sources: [
          { n: '1', label: 'Make It Stick — ch. 4' },
        ],
      },
    ],
  },
  {
    id: 'c3',
    title: "Orwell's six rules",
    when: 'Jun 9',
    preview: "What is the last of Orwell's rules?",
    messages: [
      { role: 'you', text: "What is the last of Orwell's six rules for writers?" },
      {
        role: 'retain',
        text: 'The sixth rule overrides the rest: "Break any of these rules sooner than say anything outright barbarous." Orwell places judgment above the five mechanical rules that come before it.',
        sources: [
          { n: '1', label: 'Politics and the English Language' },
        ],
      },
    ],
  },
];
