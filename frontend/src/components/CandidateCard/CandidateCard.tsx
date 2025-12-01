import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Candidate } from '../../types/position.types';
import {
  formatScore,
  getScoreBadgeClass,
  resolveCandidateIdentifier,
} from '../../utils/candidateHelpers';
import styles from './CandidateCard.module.css';

interface CandidateCardProps {
  candidate: Candidate;
}

export const CandidateCard = ({ candidate }: CandidateCardProps) => {
  const candidateId = resolveCandidateIdentifier(candidate);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: candidateId,
      data: { candidate },
    });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isDragging ? styles.dragging : ''}`}
      {...listeners}
      {...attributes}
    >
      <div className={styles.name}>{candidate.fullName}</div>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className={`badge ${getScoreBadgeClass(candidate.averageScore)}`}>
          {formatScore(candidate.averageScore)}
        </span>
        <span className={styles.step}>{candidate.currentInterviewStep}</span>
      </div>
    </div>
  );
};
