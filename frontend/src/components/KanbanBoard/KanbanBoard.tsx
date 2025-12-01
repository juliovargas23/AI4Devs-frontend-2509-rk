import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useState } from 'react';
import { Candidate, InterviewStep } from '../../types/position.types';
import { groupCandidatesByStage } from '../../utils/candidateHelpers';
import { CandidateCard } from '../CandidateCard/CandidateCard';
import { KanbanColumn } from '../KanbanColumn/KanbanColumn';
import styles from './KanbanBoard.module.css';

interface KanbanBoardProps {
  columns: InterviewStep[];
  candidates: Candidate[];
  onCandidateMove: (candidateId: string, newStageId: number) => Promise<void>;
}

export const KanbanBoard = ({
  columns,
  candidates,
  onCandidateMove,
}: KanbanBoardProps) => {
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(
    null
  );
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 120, tolerance: 6 },
    })
  );

  const handleDragStart = (event: any) => {
    const candidate = event.active.data?.current?.candidate as Candidate | null;
    setActiveCandidate(candidate ?? null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCandidate(null);
    if (!over) return;

    const candidateId = String(active.id);
    const newStageId = Number(over.id);
    const targetColumn = columns.find((column) => column.id === newStageId);
    if (!targetColumn) return;

    try {
      await onCandidateMove(candidateId, newStageId);
    } catch {
      // El componente padre maneja el rollback y la notificación
    }
  };

  const groupedCandidates = groupCandidatesByStage(candidates, columns);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveCandidate(null)}
    >
      <div className={styles.board}>
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            candidates={groupedCandidates[column.id] || []}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {activeCandidate ? <CandidateCard candidate={activeCandidate} /> : null}
      </DragOverlay>
    </DndContext>
  );
};
