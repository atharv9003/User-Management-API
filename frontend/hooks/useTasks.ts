'use client';

import { useState, useCallback } from 'react';
import type { Task, TaskStatus } from '@/types';
import * as svc from '@/lib/taskService';
import toast from 'react-hot-toast';

export function useTasks() {
  const [tasks,      setTasks]      = useState<Task[]>([]);
  const [isLoading,  setIsLoading]  = useState(false);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const loadTasks = useCallback(async (params?: { page?: number; limit?: number; status?: string }) => {
    setIsLoading(true);
    try {
      const { data } = await svc.fetchTasks(params);
      setTasks(data.data.tasks);
      setPagination({ page: data.data.page, pages: data.data.pages, total: data.data.total });
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTask = useCallback(async (payload: { title: string; description?: string; status?: TaskStatus }) => {
    const { data } = await svc.createTask(payload);
    setTasks(prev => [data.data.task, ...prev]);
    return data.data.task as Task;
  }, []);

  const editTask = useCallback(async (id: string, updates: Partial<{ title: string; description: string; status: TaskStatus }>) => {
    const { data } = await svc.updateTask(id, updates);
    setTasks(prev => prev.map(t => t._id === id ? data.data.task : t));
    return data.data.task as Task;
  }, []);

  const removeTask = useCallback(async (id: string) => {
    await svc.deleteTask(id);
    setTasks(prev => prev.filter(t => t._id !== id));
  }, []);

  return { tasks, isLoading, pagination, loadTasks, addTask, editTask, removeTask };
}
