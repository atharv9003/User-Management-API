import api from './api';
import type { TaskStatus } from '@/types';

export const fetchTasks  = (params?: { page?: number; limit?: number; status?: string }) =>
  api.get('/tasks', { params });

export const fetchTask   = (id: string) => api.get(`/tasks/${id}`);
export const createTask  = (data: { title: string; description?: string; status?: TaskStatus }) =>
  api.post('/tasks', data);

export const updateTask  = (id: string, data: Partial<{ title: string; description: string; status: TaskStatus }>) =>
  api.put(`/tasks/${id}`, data);

export const deleteTask  = (id: string) => api.delete(`/tasks/${id}`);
