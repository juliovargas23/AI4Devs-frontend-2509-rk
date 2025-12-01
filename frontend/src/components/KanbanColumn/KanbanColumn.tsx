import { useDroppable } from '@dnd-kit/core';
import { Candidate, InterviewStep } from '../../types/position.types';
import { resolveCandidateIdentifier } from '../../utils/candidateHelpers';
import { CandidateCard } from '../CandidateCard/CandidateCard';
import styles from './KanbanColumn.module.css';

interface KanbanColumnProps {
  column: InterviewStep;
  candidates: Candidate[];
}

export const KanbanColumn = ({ column, candidates }: KanbanColumnProps) => {
  const { isOver, setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div className={`${styles.column} ${isOver ? styles.isOver : ''}`}>
      <div className={styles.header}>
        <span className={styles.title}>{column.name}</span>
        <span className={styles.counter}>{candidates.length}</span>
      </div>
      <div ref={setNodeRef} className={styles.droppableArea}>
        {candidates.length === 0 ? (
          <div className={styles.emptyState}>Sin candidatos</div>
        ) : (
          candidates.map((candidate) => (
            <CandidateCard
              key={resolveCandidateIdentifier(candidate)}
              candidate={candidate}
            />
          ))
        )}
      </div>
    </div>
  );
};
