import type { Question } from '../../types';
import { PetalMark } from '../common/PetalMark';
import { useApp } from '../../store/AppContext';

interface DigestQuestionCardProps {
  question: Question;
}

export function DigestQuestionCard({ question: q }: DigestQuestionCardProps) {
  const { revealed, choose } = useApp();
  const chosen = revealed[q.id];
  const answered = chosen != null;

  return (
    <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-card)', padding: '26px 30px', marginTop: 16, border: '1px solid var(--line-500)' }}>
      <div style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--ink-900)', lineHeight: 1.5 }}>
        {q.prompt}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
        {q.options.map((text, i) => {
          const isCorrect = i === q.correct;
          const isChosen = chosen === i;
          let borderColor = 'var(--line-500)';
          let bgColor = 'var(--surface-card)';
          let animation: string | undefined;
          let textWeight: number | string = 400;
          let showDiamond = false;
          let badgeText = '';
          let opacity = 1;

          if (answered) {
            if (isCorrect) {
              borderColor = 'var(--accent-600)'; bgColor = 'var(--accent-tint)';
              animation = 'bloomIn .5s ease'; textWeight = 600; showDiamond = true; badgeText = 'CORRECT';
            } else if (isChosen) {
              borderColor = 'var(--ink-400)'; bgColor = 'var(--fill-200)'; badgeText = 'NOT QUITE';
            } else {
              opacity = 0.5;
            }
          }

          return (
            <div key={i} onClick={() => !answered && choose(q.id, i)} style={{ display: 'flex', alignItems: 'center', gap: 12, border: `1.5px solid ${borderColor}`, background: bgColor, borderRadius: 'var(--radius-control)', padding: '12px 16px', transition: 'background 0.25s, border-color 0.25s, opacity 0.25s', cursor: answered ? 'default' : 'pointer', animation, opacity }}>
              {showDiamond && <PetalMark size={14} color="var(--accent-600)" />}
              <div style={{ fontSize: 14.5, color: 'var(--ink-700)', flex: 1, fontWeight: textWeight }}>
                {text}
              </div>
              {answered && (isCorrect || isChosen) && (
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', whiteSpace: 'nowrap', color: 'var(--ink-500)' }}>
                  {badgeText}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {answered && (
        <div style={{ fontSize: 13.5, color: 'var(--ink-500)', marginTop: 12, lineHeight: 1.6 }}>
          {q.explain}
        </div>
      )}
    </div>
  );
}
