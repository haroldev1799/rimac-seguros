import { apiUrl } from '@shared/utils/axios';
import type { IPlanResponse } from '../interfaces/IPlan.interface';
import { isAxiosError } from 'axios';

export const PlanService = () => {
  const getPlan = async () => {
    try {
      return ((await apiUrl.get<IPlanResponse>('/plans.json')).data);
    } catch (error) {
      if (isAxiosError(error)) {
        return error.response?.data;
      }
    }
  };

  return {
    getPlan
  };
};
