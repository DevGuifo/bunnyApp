/**
 * Service de synchronisation automatique
 * 
 * Ce service gère la synchronisation automatique en arrière-plan :
 * - Synchronisation au démarrage de l'app (si connecté)
 * - Synchronisation périodique toutes les 5 minutes (si connecté)
 * - Synchronisation lors du retour de connexion
 */

import NetInfo from '@react-native-community/netinfo';
import { syncAll } from './syncService';

let syncInterval: any = null;
let _isAutoSyncEnabled = false;

/**
 * Active la synchronisation automatique
 * 
 * @param intervalMinutes - Intervalle entre les syncs en minutes (défaut: 5)
 */
export function enableAutoSync(intervalMinutes: number = 5): void {
  if (_isAutoSyncEnabled) {
    console.log('⚠️  Auto-sync déjà activé');
    return;
  }

  _isAutoSyncEnabled = true;
  const intervalMs = intervalMinutes * 60 * 1000;

  console.log(`🔄 Auto-sync activé (toutes les ${intervalMinutes} minutes)`);

  // Synchroniser immédiatement au démarrage
  syncIfOnline();

  // Puis synchroniser périodiquement
  syncInterval = setInterval(() => {
    syncIfOnline();
  }, intervalMs);

  // Écouter les changements de connexion
  NetInfo.addEventListener(state => {
    if (state.isConnected) {
      console.log('📡 Connexion détectée, synchronisation...');
      syncIfOnline();
    }
  });
}

/**
 * Désactive la synchronisation automatique
 */
export function disableAutoSync(): void {
  if (!_isAutoSyncEnabled) {
    return;
  }

  _isAutoSyncEnabled = false;

  if (syncInterval) {
    clearInterval(syncInterval);
    syncInterval = null;
  }

  console.log('⏸️  Auto-sync désactivé');
}

/**
 * Synchronise si l'appareil est en ligne
 */
async function syncIfOnline(): Promise<void> {
  const state = await NetInfo.fetch();
  
  if (!state.isConnected) {
    console.log('📡 Pas de connexion, synchronisation annulée');
    return;
  }

  try {
    console.log('🔄 Synchronisation automatique...');
    await syncAll();
    console.log('✅ Synchronisation automatique terminée');
  } catch (error) {
    console.error('❌ Erreur lors de la synchronisation automatique:', error);
  }
}

/**
 * Vérifie si l'auto-sync est activé
 */
export function isAutoSyncEnabled(): boolean {
  return _isAutoSyncEnabled;
}

