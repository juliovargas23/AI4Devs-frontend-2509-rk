import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { positionService } from '../services/positionService';
import { Candidate, InterviewStep } from '../types/position.types';

interface PositionState {
  positionName: string;
  columns: InterviewStep[];
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
}

export const usePositionData = (positionId?: string) => {
  const [state, setState] = useState<PositionState>({
    positionName: '',
    columns: [],
    candidates: [],
    loading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    if (!positionId) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: 'Identificador de posición no disponible',
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      let flowData: Awaited<
        ReturnType<typeof positionService.getInterviewFlow>
      > | null = null;

      try {
        flowData = await positionService.getInterviewFlow(positionId);
      } catch (flowError) {
        const isNotFound =
          axios.isAxiosError(flowError) &&
          flowError.response?.status === 404;
        if (!isNotFound) {
          throw flowError;
        }
        console.warn(
          'No se encontró flujo de entrevistas para esta posición. Mostrando estado vacío.'
        );
      }

      let candidatesData: Candidate[] = [];

      try {
        candidatesData = await positionService.getCandidates(positionId);
      } catch (candidateError) {
        const isNotFound =
          axios.isAxiosError(candidateError) &&
          candidateError.response?.status === 404;
        if (!isNotFound) {
          throw candidateError;
        }
        // Si no hay candidatos, seguimos con lista vacía
        candidatesData = [];
        console.warn('No se encontraron candidatos para esta posición.');
      }

      // Normaliza respuesta: algunos backends devuelven { interviewFlow: { positionName, interviewFlow } }
      const normalizedFlow =
        flowData && 'positionName' in flowData
          ? flowData
          : (flowData as any)?.interviewFlow ?? null;

      const steps = normalizedFlow?.interviewFlow?.interviewSteps ?? [];
      const sortedColumns = [...steps].sort(
        (a, b) => a.orderIndex - b.orderIndex
      );

      setState({
        positionName: normalizedFlow?.positionName || 'Proceso de selección',
        columns: sortedColumns,
        candidates: candidatesData,
        loading: false,
        error:
          normalizedFlow && steps.length > 0
            ? null
            : 'No hay flujo de entrevistas configurado.',
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Error al cargar datos',
      }));
    }
  }, [positionId]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { ...state, refetch };
};
