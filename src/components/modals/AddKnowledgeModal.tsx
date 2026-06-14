import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { AddKnowledgeStep1 } from './AddKnowledgeStep1';
import { AddKnowledgeStep2 } from './AddKnowledgeStep2';
import { AddKnowledgeStep3 } from './AddKnowledgeStep3';

export function AddKnowledgeModal() {
  const navigate = useNavigate();
  const {
    addOpen, addStep, addType, addTitle, addCol, addNewCol, lastAdded,
    closeAdd, pickType, backToType, submitAdd, addAnother, viewInLibraryCol,
    setAddTitle, setAddCol, setAddNewCol,
  } = useApp();

  if (!addOpen) return null;

  const addColSel = (addNewCol || '').trim() || addCol;
  const canSubmit = !!((addTitle || '').trim() && addColSel);

  const handleViewInLibrary = () => {
    const col = viewInLibraryCol();
    closeAdd();
    navigate('/library', { state: { filter: col } });
  };

  return (
    <div
      onClick={closeAdd}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(20,20,25,0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 60, padding: 24,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 540, maxWidth: '100%', background: 'var(--surface-app)',
          borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-modal)', overflow: 'hidden',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Add knowledge"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 26px', borderBottom: '1px solid var(--line-500)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--ink-900)' }}>
            Add knowledge
          </div>
          <button onClick={closeAdd} aria-label="Close modal" style={{ width: 30, height: 30, borderRadius: 'var(--radius-circle)', background: 'var(--fill-200)', color: 'var(--ink-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer', border: 'none', fontFamily: 'var(--font-body)' }}>
            ×
          </button>
        </div>

        {addStep === 1 && <AddKnowledgeStep1 onPick={pickType} />}
        {addStep === 2 && (
          <AddKnowledgeStep2
            addType={addType}
            addTitle={addTitle}
            addCol={addCol}
            addNewCol={addNewCol}
            canSubmit={canSubmit}
            onBackToType={backToType}
            onTitleChange={setAddTitle}
            onColChange={setAddCol}
            onNewColChange={setAddNewCol}
            onCancel={closeAdd}
            onSubmit={submitAdd}
          />
        )}
        {addStep === 3 && (
          <AddKnowledgeStep3
            title={lastAdded?.title ?? ''}
            col={lastAdded?.col ?? ''}
            onAddAnother={addAnother}
            onViewInLibrary={handleViewInLibrary}
          />
        )}
      </div>
    </div>
  );
}
