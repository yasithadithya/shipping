import { request } from '../client';
import type { ApiRole } from '../types';

export const rolesService = {
  getRoles: () => {
    return request<{ success: boolean; count: number; data: ApiRole[] }>('/roles');
  }
};
