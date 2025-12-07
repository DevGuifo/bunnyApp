/**
 * Résolveur de conflits pour la synchronisation
 * 
 * Ce service gère les conflits qui peuvent survenir lors de la synchronisation
 * bidirectionnelle entre WatermelonDB (local) et Supabase (cloud).
 * 
 * Stratégie par défaut: Last Write Wins (dernière écriture gagne)
 */

import { ConflictResolution } from './types';

/**
 * Résout un conflit entre une version locale et distante
 * 
 * @param localData - Données locales (WatermelonDB)
 * @param remoteData - Données distantes (Supabase)
 * @param strategy - Stratégie de résolution ('local_wins', 'remote_wins', 'merge')
 * @returns Résolution du conflit
 */
export function resolveConflict(
  localData: any,
  remoteData: any,
  strategy: 'local_wins' | 'remote_wins' | 'merge' = 'local_wins'
): ConflictResolution {
  const localUpdatedAt = new Date(localData.updated_at || localData.updatedAt || 0);
  const remoteUpdatedAt = new Date(remoteData.updated_at || remoteData.updatedAt || 0);

  switch (strategy) {
    case 'local_wins':
      return {
        strategy: 'local_wins',
        resolved: true,
        localData,
        remoteData,
        mergedData: localData,
      };

    case 'remote_wins':
      return {
        strategy: 'remote_wins',
        resolved: true,
        localData,
        remoteData,
        mergedData: remoteData,
      };

    case 'merge':
      // Fusion intelligente : prendre la version la plus récente pour chaque champ
      const merged = { ...localData };
      
      // Comparer les timestamps
      if (remoteUpdatedAt > localUpdatedAt) {
        // La version distante est plus récente, on la prend comme base
        Object.keys(remoteData).forEach(key => {
          if (remoteData[key] !== null && remoteData[key] !== undefined) {
            merged[key] = remoteData[key];
          }
        });
      } else {
        // La version locale est plus récente, on garde les valeurs locales
        // mais on ajoute les valeurs distantes qui n'existent pas localement
        Object.keys(remoteData).forEach(key => {
          if (merged[key] === null || merged[key] === undefined) {
            merged[key] = remoteData[key];
          }
        });
      }
      
      // Toujours prendre le updated_at le plus récent
      merged.updated_at = remoteUpdatedAt > localUpdatedAt 
        ? remoteData.updated_at || remoteData.updatedAt
        : localData.updated_at || localData.updatedAt;

      return {
        strategy: 'merge',
        resolved: true,
        localData,
        remoteData,
        mergedData: merged,
      };

    default:
      // Par défaut, last write wins (comparaison des timestamps)
      const winner = remoteUpdatedAt > localUpdatedAt ? remoteData : localData;
      return {
        strategy: 'local_wins',
        resolved: true,
        localData,
        remoteData,
        mergedData: winner,
      };
  }
}

/**
 * Compare deux dates pour déterminer quelle version est la plus récente
 * 
 * @param date1 - Première date
 * @param date2 - Deuxième date
 * @returns true si date1 est plus récente que date2
 */
export function isNewer(date1: Date | string, date2: Date | string): boolean {
  const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
  const d2 = typeof date2 === 'string' ? new Date(date2) : date2;
  return d1.getTime() > d2.getTime();
}

