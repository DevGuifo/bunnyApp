/**
 * Hook React pour gérer la synchronisation
 * 
 * Ce hook fournit une interface simple pour synchroniser les données
 * depuis l'interface utilisateur.
 */

import { useState, useCallback } from 'react';
import { syncAll, syncToCloud, syncFromCloud, type SyncResult } from '../services/sync';

export interface UseSyncReturn {
  isSyncing: boolean;
  lastSync: Date | null;
  error: string | null;
  syncAll: () => Promise<{ upload: SyncResult; download: SyncResult }>;
  syncToCloud: () => Promise<SyncResult>;
  syncFromCloud: () => Promise<SyncResult>;
}

/**
 * Hook pour gérer la synchronisation des données
 * 
 * @example
 * ```tsx
 * const { isSyncing, syncAll, error } = useSync();
 * 
 * const handleSync = async () => {
 *   const result = await syncAll();
 *   console.log('Sync terminée:', result);
 * };
 * ```
 */
export function useSync(): UseSyncReturn {
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSyncAll = useCallback(async () => {
    setIsSyncing(true);
    setError(null);

    try {
      const result = await syncAll();
      setLastSync(new Date());
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors de la synchronisation';
      setError(errorMessage);
      console.error('Erreur sync:', err);
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const handleSyncToCloud = useCallback(async () => {
    setIsSyncing(true);
    setError(null);

    try {
      const result = await syncToCloud();
      setLastSync(new Date());
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors de l\'upload';
      setError(errorMessage);
      console.error('Erreur upload:', err);
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const handleSyncFromCloud = useCallback(async () => {
    setIsSyncing(true);
    setError(null);

    try {
      const result = await syncFromCloud();
      setLastSync(new Date());
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'Erreur lors du download';
      setError(errorMessage);
      console.error('Erreur download:', err);
      throw err;
    } finally {
      setIsSyncing(false);
    }
  }, []);

  return {
    isSyncing,
    lastSync,
    error,
    syncAll: handleSyncAll,
    syncToCloud: handleSyncToCloud,
    syncFromCloud: handleSyncFromCloud,
  };
}

