/**
 * Hook pour récupérer et observer les tâches
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseTasksOptions {
  status?: 'pending' | 'completed' | 'cancelled';
  priority?: 'low' | 'medium' | 'high';
  rabbitId?: string;
  dueDateFrom?: Date;
  dueDateTo?: Date;
}

/**
 * Hook pour récupérer la liste des tâches avec filtres
 * 
 * @param options - Options de filtrage
 * @returns Liste observable des tâches
 */
export function useTasks(options: UseTasksOptions = {}) {
  const { status, priority, rabbitId, dueDateFrom, dueDateTo } = options;

  const tasksQuery = database.collections
    .get('tasks')
    .query(
      ...(status ? [Q.where('status', status)] : []),
      ...(priority ? [Q.where('priority', priority)] : []),
      ...(rabbitId ? [Q.where('rabbit_id', rabbitId)] : []),
      ...(dueDateFrom ? [Q.where('due_date', Q.gte(dueDateFrom.toISOString().split('T')[0]))] : []),
      ...(dueDateTo ? [Q.where('due_date', Q.lte(dueDateTo.toISOString().split('T')[0]))] : []),
      Q.sortBy('due_date', Q.asc),
    );

  return useObservable(tasksQuery.observe()) || [];
}

/**
 * Hook pour récupérer une tâche par son ID
 */
export function useTask(taskId: string | null | undefined) {
  if (!taskId) {
    return null;
  }

  const taskQuery = database.collections
    .get('tasks')
    .findAndObserve(taskId);

  return useObservable(taskQuery);
}

/**
 * Hook pour récupérer les tâches du jour
 */
export function useTodayTasks() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return useTasks({
    status: 'pending',
    dueDateFrom: today,
    dueDateTo: tomorrow,
  });
}

/**
 * Hook pour récupérer les tâches en retard
 */
export function useOverdueTasks() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return useTasks({
    status: 'pending',
    dueDateTo: today,
  });
}

/**
 * Hook pour récupérer les statistiques des tâches
 */
export function useTasksStats() {
  const allTasks = useTasks();

  const stats = {
    total: allTasks.length,
    pending: allTasks.filter((t: any) => t.status === 'pending').length,
    completed: allTasks.filter((t: any) => t.status === 'completed').length,
    highPriority: allTasks.filter((t: any) => t.priority === 'high' && t.status === 'pending').length,
    today: useTodayTasks().length,
    overdue: useOverdueTasks().length,
  };

  return stats;
}

