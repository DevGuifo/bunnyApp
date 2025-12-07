/**
 * Types pour le système de synchronisation
 * 
 * Ces types définissent la structure des données utilisées pour synchroniser
 * WatermelonDB (local) avec Supabase (cloud).
 */

export type SyncAction = 'create' | 'update' | 'delete';

export type SyncStatus = 'pending' | 'syncing' | 'synced' | 'error';

export interface SyncRecord {
  id: string;
  tableName: string;
  recordId: string;
  action: SyncAction;
  status: SyncStatus;
  syncAttempts: number;
  lastSyncAttempt: Date | null;
  errorMessage: string | null;
  data?: any; // Données à synchroniser
}

export interface SyncResult {
  success: boolean;
  synced: number; // Nombre d'enregistrements synchronisés
  failed: number; // Nombre d'échecs
  errors: Array<{
    table: string;
    recordId: string;
    error: string;
  }>;
}

export interface ConflictResolution {
  strategy: 'local_wins' | 'remote_wins' | 'merge' | 'manual';
  resolved: boolean;
  localData?: any;
  remoteData?: any;
  mergedData?: any;
}

export type TableName = 'rabbits' | 'matings' | 'litters' | 'tasks' | 'events' | 'goals';

