import { Candidate, InterviewStep } from '../types/position.types';

export const groupCandidatesByStage = (
  candidates: Candidate[],
  columns: InterviewStep[]
): Record<number, Candidate[]> => {
  return columns.reduce((acc, column) => {
    acc[column.id] = candidates.filter(
      (candidate) => candidate.currentInterviewStep === column.name
    );
    return acc;
  }, {} as Record<number, Candidate[]>);
};

export const formatScore = (score: number): string => {
  if (score === 0) return 'Sin evaluar';
  return `${score.toFixed(1)} ⭐`;
};

export const getScoreBadgeClass = (score: number): string => {
  if (score === 0) return 'bg-secondary';
  if (score < 3) return 'bg-danger';
  if (score < 4) return 'bg-warning text-dark';
  return 'bg-success';
};

export const resolveCandidateIdentifier = (candidate: Candidate): string => {
  const id =
    candidate.id ??
    candidate.applicationId ??
    candidate.fullName?.split(' ').join('-').toLowerCase();
  return String(id);
};
