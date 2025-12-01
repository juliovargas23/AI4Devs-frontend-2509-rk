import { apiClient } from './api';
import {
  Candidate,
  PositionData,
  UpdateStagePayload,
  UpdateStageResponse,
} from '../types/position.types';

export const positionService = {
  getInterviewFlow: async (positionId: string): Promise<PositionData> => {
    const { data } = await apiClient.get<PositionData>(
      `/positions/${positionId}/interviewFlow`
    );
    return data;
  },

  getCandidates: async (positionId: string): Promise<Candidate[]> => {
    const { data } = await apiClient.get<Candidate[]>(
      `/positions/${positionId}/candidates`
    );
    return data;
  },

  updateCandidateStage: async (
    candidateId: string,
    payload: UpdateStagePayload
  ): Promise<UpdateStageResponse> => {
    const { data } = await apiClient.put<UpdateStageResponse>(
      `/candidates/${candidateId}`,
      payload
    );
    return data;
  },
};
