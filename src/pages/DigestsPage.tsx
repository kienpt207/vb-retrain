import { useNavigate } from 'react-router-dom';
import { QUESTIONS } from '../data/questions';
import { PetalMark } from '../components/common/PetalMark';
import { SynthesisCard } from '../components/digests/SynthesisCard';
import { DigestFadingCard } from '../components/digests/DigestFadingCard';
import { DigestQuestionCard } from '../components/digests/DigestQuestionCard';

const DIGEST_DATA = [
  {
    id: 'f3',
    tag: 'FADING · 38 DAYS UNREVIEWED',
    title: 'The Ebbinghaus savings method',
    body: 'Relearning is faster than first learning — the time saved measures what memory silently kept.',
    btn: 'Re-read the passage',
    revivedTag: 'REVIEWED · JUST NOW',
  },
  {
    id: 'f2',
    tag: 'ĐANG MỜ DẦN · 41 NGÀY CHƯA ÔN',
    title: 'Tết Mậu Thân 1968 — bối cảnh truyền thông',
    body: 'Cuộc chiến đầu tiên diễn ra trong phòng khách — dư luận đổi chiều trước cả chiến trường.',
    btn: 'Đọc lại đoạn trích',
    revivedTag: 'REVIEWED · JUST NOW',
  },
];

export function DigestsPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '6px 0 0' }}>
      <div style={{ width: 600, margin: '0 auto', padding: '52px 0 76px' }}>

        {/* Brand lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
          <PetalMark size={14} color="var(--ink-500)" />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--ink-900)' }}>Retain</div>
        </div>

        <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-500)', marginTop: 8 }}>
          Weekly recap · June 1–7, 2026 · 4 min read
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, color: 'var(--ink-900)', textAlign: 'center', margin: '22px 0 0', lineHeight: 1.3 }}>
          Two threads, one<br />pattern this week
        </h1>

        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--ink-700)', margin: '26px 0 0' }}>
          Seven pieces entered your library this week. Two threads dominated — both circling how memory gets made, and how it is managed.
        </p>

        <SynthesisCard
          num="01"
          title="Retrieval beats re-reading"
          body="Pulling an idea from memory strengthens it far more than re-exposure. Highlights feel familiar but stay unproducible — and your own June 3 note proposed the fix: draft from memory first, then check the source."
          sources={'From Make It Stick ch. 4 · "The Testing Effect" (Bjork) · your note, June 3'}
        />
        <SynthesisCard
          num="02"
          title="Ký ức tập thể và nghề báo"
          body={<>Ký ức tập thể không được lưu giữ mà được <em>biên tập</em>: báo chí chọn điều gì được nhắc lại, và mỗi lần nhắc lại viết lại chính sự kiện. Trí nhớ cá nhân của bạn cũng vận hành như một tòa soạn.</>}
          sources='Từ "Báo chí và ký ức tập thể" (Tia Sáng) · "Báo Tết Sài Gòn trước 1975"'
        />

        {/* Resurfaced */}
        <div style={{ marginTop: 40, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 600, color: 'var(--ink-900)' }}>
            Resurfaced — fading from memory
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink-500)', marginTop: 6 }}>
            Two ideas you haven't reviewed in over a month.
          </div>
        </div>

        {DIGEST_DATA.map((d) => (
          <DigestFadingCard key={d.id} data={d} />
        ))}

        {/* Three questions */}
        <div style={{ marginTop: 44, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 600, color: 'var(--ink-900)' }}>
            Three questions — one click each
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink-500)', marginTop: 6 }}>
            One click each. The answer reveals instantly.
          </div>
        </div>

        {QUESTIONS.map((q) => (
          <DigestQuestionCard key={q.id} question={q} />
        ))}

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: 48, paddingTop: 28, borderTop: '1px solid var(--line-500)' }}>
          <div style={{ fontSize: 13.5, color: 'var(--ink-500)', lineHeight: 1.8 }}>
            You read 7 pieces this week. Recall on this digest feeds next week's schedule.
          </div>
          <div style={{ display: 'inline-flex', gap: 10, marginTop: 18 }}>
            <button onClick={() => navigate('/ask')} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--surface-app)', background: 'var(--accent-600)', borderRadius: 'var(--radius-pill)', padding: '10px 22px', cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
              Ask a follow-up →
            </button>
            <button onClick={() => navigate('/overview')} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--accent-600)', background: 'var(--fill-200)', borderRadius: 'var(--radius-pill)', padding: '10px 22px', cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
              Back to overview
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
