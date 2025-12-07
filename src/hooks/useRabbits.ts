/**
 * Hook pour récupérer et observer la liste des lapins
 * 
 * Ce hook utilise les observables de WatermelonDB pour mettre à jour
 * automatiquement l'UI quand les données changent.
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseRabbitsOptions {
  status?: 'active' | 'sold' | 'dead' | 'retired';
  sex?: 'male' | 'female';
  searchQuery?: string;
}

/**
 * Hook pour récupérer la liste des lapins avec filtres
 * 
 * @param options - Options de filtrage
 * @returns Liste observable des lapins
 * 
 * @example
 * ```tsx
 * const rabbits = useRabbits({ status: 'active', sex: 'female' });
 * ```
 */
export function useRabbits(options: UseRabbitsOptions = {}) {
  const { status, sex, searchQuery } = options;

  const rabbitsQuery = database.collections
    .get('rabbits')
    .query(
      ...(status ? [Q.where('status', status)] : []),
      ...(sex ? [Q.where('sex', sex)] : []),
      Q.sortBy('name', Q.asc),
    );

  const rabbits = useObservable(rabbitsQuery.observe());

  // Filtrer par recherche si nécessaire
  if (searchQuery) {
    return rabbits?.filter((rabbit: any) =>
      rabbit.name?.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];
  }

  return rabbits || [];
}

/**
 * Hook pour récupérer un lapin par son ID
 * 
 * @param rabbitId - ID du lapin
 * @returns Lapin observable ou null
 */
export function useRabbit(rabbitId: string | null | undefined) {
  if (!rabbitId) {
    return null;
  }

  const rabbitQuery = database.collections
    .get('rabbits')
    .findAndObserve(rabbitId);

  return useObservable(rabbitQuery);
}

/**
 * Hook pour récupérer les statistiques des lapins
 * 
 * @returns Statistiques observables
 */
export function useRabbitsStats() {
  const allRabbits = useRabbits();

  const stats = {
    total: allRabbits.length,
    active: allRabbits.filter((r: any) => r.status === 'active').length,
    males: allRabbits.filter((r: any) => r.sex === 'male').length,
    females: allRabbits.filter((r: any) => r.sex === 'female').length,
    sold: allRabbits.filter((r: any) => r.status === 'sold').length,
    dead: allRabbits.filter((r: any) => r.status === 'dead').length,
  };

  return stats;
}

