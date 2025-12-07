/**
 * Hook pour récupérer et observer les accouplements
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseMatingsOptions {
  status?: 'planned' | 'pregnant' | 'completed' | 'failed';
  maleId?: string;
  femaleId?: string;
}

/**
 * Hook pour récupérer la liste des accouplements avec filtres
 */
export function useMatings(options: UseMatingsOptions = {}) {
  const { status, maleId, femaleId } = options;

  const matingsQuery = database.collections
    .get('matings')
    .query(
      ...(status ? [Q.where('status', status)] : []),
      ...(maleId ? [Q.where('male_id', maleId)] : []),
      ...(femaleId ? [Q.where('female_id', femaleId)] : []),
      Q.sortBy('mating_date', Q.desc),
    );

  return useObservable(matingsQuery.observe()) || [];
}

/**
 * Hook pour récupérer un accouplement par son ID
 */
export function useMating(matingId: string | null | undefined) {
  if (!matingId) {
    return null;
  }

  const matingQuery = database.collections
    .get('matings')
    .findAndObserve(matingId);

  return useObservable(matingQuery);
}

/**
 * Hook pour récupérer les gestations en cours
 */
export function useActiveGestations() {
  const matingsQuery = database.collections
    .get('matings')
    .query(
      Q.where('status', Q.oneOf(['planned', 'pregnant'])),
      Q.sortBy('mating_date', Q.desc),
    );

  return useObservable(matingsQuery.observe()) || [];
}

/**
 * Hook pour récupérer les mises bas imminentes (dans les 3 prochains jours)
 */
export function useImminentBirths() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const inThreeDays = new Date(today);
  inThreeDays.setDate(inThreeDays.getDate() + 3);

  const matingsQuery = database.collections
    .get('matings')
    .query(
      Q.where('status', Q.oneOf(['planned', 'pregnant'])),
      Q.where('expected_birth_date', Q.gte(today.toISOString().split('T')[0])),
      Q.where('expected_birth_date', Q.lte(inThreeDays.toISOString().split('T')[0])),
      Q.sortBy('expected_birth_date', Q.asc),
    );

  return useObservable(matingsQuery.observe()) || [];
}

