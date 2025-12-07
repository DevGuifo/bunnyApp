/**
 * Hook pour récupérer et observer les portées
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseLittersOptions {
  matingId?: string;
}

/**
 * Hook pour récupérer la liste des portées
 */
export function useLitters(options: UseLittersOptions = {}) {
  const { matingId } = options;

  const littersQuery = database.collections
    .get('litters')
    .query(
      ...(matingId ? [Q.where('mating_id', matingId)] : []),
      Q.sortBy('birth_date', Q.desc),
    );

  return useObservable(littersQuery.observe()) || [];
}

/**
 * Hook pour récupérer une portée par son ID
 */
export function useLitter(litterId: string | null | undefined) {
  if (!litterId) {
    return null;
  }

  const litterQuery = database.collections
    .get('litters')
    .findAndObserve(litterId);

  return useObservable(litterQuery);
}

/**
 * Hook pour récupérer les portées récentes (30 derniers jours)
 */
export function useRecentLitters() {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const littersQuery = database.collections
    .get('litters')
    .query(
      Q.where('birth_date', Q.gte(thirtyDaysAgo.toISOString().split('T')[0])),
      Q.sortBy('birth_date', Q.desc),
    );

  return useObservable(littersQuery.observe()) || [];
}

