/**
 * Hook pour récupérer et observer les objectifs
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseGoalsOptions {
  status?: 'active' | 'completed' | 'cancelled';
  goalType?: 'rabbit_count' | 'reproduction' | 'sales' | 'other';
}

/**
 * Hook pour récupérer la liste des objectifs avec filtres
 */
export function useGoals(options: UseGoalsOptions = {}) {
  const { status, goalType } = options;

  const goalsQuery = database.collections
    .get('goals')
    .query(
      ...(status ? [Q.where('status', status)] : []),
      ...(goalType ? [Q.where('goal_type', goalType)] : []),
      Q.sortBy('deadline', Q.asc),
    );

  return useObservable(goalsQuery.observe()) || [];
}

/**
 * Hook pour récupérer un objectif par son ID
 */
export function useGoal(goalId: string | null | undefined) {
  if (!goalId) {
    return null;
  }

  const goalQuery = database.collections
    .get('goals')
    .findAndObserve(goalId);

  return useObservable(goalQuery);
}

/**
 * Hook pour récupérer les objectifs actifs
 */
export function useActiveGoals() {
  return useGoals({ status: 'active' });
}

/**
 * Hook pour récupérer les objectifs en retard
 */
export function useOverdueGoals() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const goalsQuery = database.collections
    .get('goals')
    .query(
      Q.where('status', 'active'),
      Q.where('deadline', Q.lt(today.getTime())),
      Q.sortBy('deadline', Q.asc),
    );

  return useObservable(goalsQuery.observe()) || [];
}

/**
 * Hook pour récupérer les statistiques des objectifs
 */
export function useGoalsStats() {
  const allGoals = useGoals();

  const stats = {
    total: allGoals.length,
    active: allGoals.filter((g: any) => g.status === 'active').length,
    completed: allGoals.filter((g: any) => g.status === 'completed').length,
    overdue: useOverdueGoals().length,
    averageProgress: allGoals.length > 0
      ? Math.round(
          allGoals.reduce((sum: number, g: any) => {
            const progress = g.targetValue > 0 
              ? (g.currentValue / g.targetValue) * 100 
              : 0;
            return sum + Math.min(100, progress);
          }, 0) / allGoals.length
        )
      : 0,
  };

  return stats;
}

