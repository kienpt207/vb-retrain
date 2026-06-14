import type { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    prompt: 'Which practice most improves long-term retention?',
    options: [
      'Re-reading highlighted passages',
      'Spaced self-quizzing, just as forgetting begins',
      'Copying notes out verbatim',
    ],
    correct: 1,
    explain: 'Rooted in Make It Stick, ch. 4 — the retrieval struggle is what sets the memory.',
  },
  {
    id: 'q2',
    prompt: 'Đường cong lãng quên của Ebbinghaus mô tả điều gì?',
    options: [
      'Tốc độ quên dốc nhất ngay sau khi học, rồi giảm dần',
      'Trí nhớ tăng tuyến tính theo số lần ôn tập',
      'Giấc ngủ không ảnh hưởng đến việc ghi nhớ',
    ],
    correct: 0,
    explain: 'Đường cong dốc nhất ngay sau khi học rồi thoải dần — vì vậy ôn tập cách quãng lại hiệu quả.',
  },
  {
    id: 'q3',
    prompt: "Which of Orwell's six rules overrides the others?",
    options: [
      'Never use a long word where a short one will do',
      'Break any of these rules sooner than say anything barbarous',
    ],
    correct: 1,
    explain: 'Rule vi puts judgment before dogma — break any rule sooner than write something outright barbarous.',
  },
];
