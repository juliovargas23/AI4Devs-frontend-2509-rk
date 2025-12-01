import { useEffect, useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { KanbanBoard } from '../../components/KanbanBoard/KanbanBoard';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { ToastNotification } from '../../components/Toast/ToastNotification';
import { usePositionData } from '../../hooks/usePositionData';
import { useToast } from '../../hooks/useToast';
import { positionService } from '../../services/positionService';
import { Candidate } from '../../types/position.types';
import { resolveCandidateIdentifier } from '../../utils/candidateHelpers';
import styles from './Position.module.css';

const Position = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { positionName, columns, candidates, loading, error, refetch } =
    usePositionData(id);
  const [displayCandidates, setDisplayCandidates] = useState<Candidate[]>([]);
  const { toast, hideToast, showToast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setDisplayCandidates(candidates);
  }, [candidates]);

  const handleCandidateMove = async (
    candidateId: string,
    newStageId: number
  ) => {
    const targetColumn = columns.find((column) => column.id === newStageId);
    const candidate = displayCandidates.find(
      (item) => resolveCandidateIdentifier(item) === candidateId
    );

    if (!targetColumn || !candidate) return;

    if (candidate.currentInterviewStep === targetColumn.name) return;

    const previousStep = candidate.currentInterviewStep;

    setIsUpdating(true);
    setDisplayCandidates((prev) =>
      prev.map((item) =>
        resolveCandidateIdentifier(item) === candidateId
          ? { ...item, currentInterviewStep: targetColumn.name }
          : item
      )
    );

    try {
      await positionService.updateCandidateStage(candidateId, {
        applicationId: String(
          candidate.applicationId ?? candidate.id ?? candidateId
        ),
        currentInterviewStep: targetColumn.id,
      });
      showToast('Etapa del candidato actualizada', 'success');
    } catch (updateError) {
      setDisplayCandidates((prev) =>
        prev.map((item) =>
          resolveCandidateIdentifier(item) === candidateId
            ? { ...item, currentInterviewStep: previousStep }
            : item
        )
      );
      showToast(
        'No pudimos actualizar la etapa del candidato. Intenta de nuevo.',
        'error'
      );
      throw updateError;
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className={styles.page}>
      <PageHeader
        title={positionName || 'Proceso de selección'}
        subtitle="Organiza candidatos por etapa y actualiza su avance."
        onBack={() => navigate('/positions')}
      />

      <div className={styles.content}>
        {loading ? (
          <div className={styles.centered}>
            <Spinner animation="border" role="status" variant="primary" />
            <p className="text-muted mt-3 mb-0">Cargando proceso...</p>
          </div>
        ) : error ? (
          <div className={styles.stateCard}>
            <p className="text-danger fw-semibold mb-2">
              No pudimos cargar la posición.
            </p>
            <p className="text-muted">{error}</p>
            <Button variant="primary" onClick={refetch}>
              Reintentar
            </Button>
          </div>
        ) : columns.length === 0 ? (
          <div className={styles.stateCard}>
            <p className="fw-semibold mb-2">No hay etapas configuradas</p>
            <p className="text-muted mb-0">
              Configura el flujo de entrevistas para visualizar el tablero.
            </p>
          </div>
        ) : (
          <>
            {isUpdating && (
              <div className={styles.updatingFlag}>Actualizando candidato...</div>
            )}
            <KanbanBoard
              columns={columns}
              candidates={displayCandidates}
              onCandidateMove={handleCandidateMove}
            />
          </>
        )}
      </div>

      <ToastNotification
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    </div>
  );
};

export default Position;
