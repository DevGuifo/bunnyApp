/**
 * Service de synchronisation WatermelonDB ↔ Supabase
 * 
 * Ce service gère la synchronisation bidirectionnelle entre la base de données
 * locale (WatermelonDB) et le cloud (Supabase).
 * 
 * Fonctionnalités:
 * - Upload des données locales non synchronisées vers Supabase
 * - Download des données distantes vers WatermelonDB
 * - Gestion des conflits
 * - Upload des images vers Supabase Storage
 */

import { database } from '../../database';
import { supabaseClient } from '../supabase';
import { getCurrentUser } from '../supabase/auth';
import { uploadRabbitPhoto, getPublicImageUrl } from '../supabase/storage';
import { resolveConflict } from './conflictResolver';
import type { SyncResult, TableName } from './types';
import NetInfo from '@react-native-community/netinfo';
import RNFS from 'react-native-fs';
import { atobPolyfill } from '../../utils/atobPolyfill';

// Mapping entre les noms de tables WatermelonDB et Supabase
const TABLE_MAPPING: Record<string, TableName> = {
  rabbits: 'rabbits',
  matings: 'matings',
  litters: 'litters',
  tasks: 'tasks',
  events: 'events',
  goals: 'goals',
};

// Ajouter Goals à la synchronisation

/**
 * Vérifie si l'appareil est connecté à Internet
 */
async function isOnline(): Promise<boolean> {
  const state = await NetInfo.fetch();
  return state.isConnected ?? false;
}

/**
 * Convertit un modèle WatermelonDB en objet JSON pour Supabase
 */
function modelToSupabaseData(model: any, userId: string): any {
  const data: any = {
    user_id: userId,
  };

  // Mapper les champs WatermelonDB vers Supabase
  Object.keys(model._raw).forEach(key => {
    if (key === 'id') {
      data.id = model._raw.id;
    } else if (key === 'is_synced') {
      // Ne pas inclure is_synced dans Supabase
      return;
    } else {
      // Convertir snake_case vers snake_case (déjà compatible)
      data[key] = model._raw[key];
    }
  });

  // Convertir les dates en format ISO string
  if (data.birth_date) {
    data.birth_date = data.birth_date instanceof Date 
      ? data.birth_date.toISOString().split('T')[0]
      : data.birth_date;
  }
  if (data.acquisition_date) {
    data.acquisition_date = data.acquisition_date instanceof Date
      ? data.acquisition_date.toISOString().split('T')[0]
      : data.acquisition_date;
  }
  if (data.mating_date) {
    data.mating_date = data.mating_date instanceof Date
      ? data.mating_date.toISOString().split('T')[0]
      : data.mating_date;
  }
  if (data.due_date) {
    data.due_date = data.due_date instanceof Date
      ? data.due_date.toISOString().split('T')[0]
      : data.due_date;
  }
  if (data.event_date) {
    data.event_date = data.event_date instanceof Date
      ? data.event_date.toISOString().split('T')[0]
      : data.event_date;
  }
  if (data.deadline) {
    data.deadline = data.deadline instanceof Date
      ? data.deadline.toISOString().split('T')[0]
      : data.deadline;
  }

  return data;
}

/**
 * Synchronise les données locales vers Supabase (Upload)
 */
export async function syncToCloud(): Promise<SyncResult> {
  const result: SyncResult = {
    success: true,
    synced: 0,
    failed: 0,
    errors: [],
  };

  // Vérifier la connexion
  if (!(await isOnline())) {
    console.log('📡 Pas de connexion Internet, synchronisation annulée');
    return result;
  }

  // Vérifier l'authentification
  const user = await getCurrentUser();
  if (!user) {
    console.warn('⚠️  Utilisateur non authentifié, synchronisation annulée');
    return result;
  }

  const userId = user.id;

  try {
    // Pour chaque table, récupérer les enregistrements non synchronisés
    for (const [localTable, supabaseTable] of Object.entries(TABLE_MAPPING)) {
      try {
        const collection = database.collections.get(localTable);
        
        // Récupérer tous les enregistrements non synchronisés
        const unsyncedRecords = await collection
          .query()
          .fetch();

        // Filtrer ceux qui ont is_synced = false
        const toSync = unsyncedRecords.filter((record: any) => {
          return record.isSynced === false || record.isSynced === 0;
        });

        console.log(`📤 Synchronisation de ${toSync.length} ${localTable}...`);

        for (const record of toSync) {
          try {
            const supabaseData = modelToSupabaseData(record, userId);

            // Déterminer l'action (create ou update)
            const existing = await supabaseClient
              .from(supabaseTable)
              .select('id')
              .eq('id', record.id)
              .single();

            let response;
            if (existing.data) {
              // Update
              response = await supabaseClient
                .from(supabaseTable)
                .update(supabaseData)
                .eq('id', record.id)
                .select()
                .single();
            } else {
              // Create
              response = await supabaseClient
                .from(supabaseTable)
                .insert(supabaseData)
                .select()
                .single();
            }

            if (response.error) {
              throw response.error;
            }

            // Marquer comme synchronisé dans WatermelonDB
            await database.write(async () => {
              await record.update((r: any) => {
                r.isSynced = true;
                r.updatedAt = new Date();
              });
            });

            // Si c'est un lapin avec une photo locale, uploader l'image
            if (localTable === 'rabbits' && (record as any).photoUri && !(record as any).photoUrl) {
              try {
                await syncRabbitPhoto(record, userId);
              } catch (photoError) {
                console.warn('⚠️  Erreur upload photo:', photoError);
                // Ne pas faire échouer la sync pour une erreur de photo
              }
            }

            result.synced++;
          } catch (error: any) {
            console.error(`❌ Erreur sync ${localTable} ${record.id}:`, error);
            result.failed++;
            result.errors.push({
              table: localTable,
              recordId: record.id,
              error: error.message || String(error),
            });

            // Incrémenter le compteur de tentatives (à implémenter dans un modèle SyncLog)
          }
        }
      } catch (error: any) {
        console.error(`❌ Erreur lors de la sync de la table ${localTable}:`, error);
        result.errors.push({
          table: localTable,
          recordId: 'unknown',
          error: error.message || String(error),
        });
      }
    }

    console.log(`✅ Synchronisation terminée: ${result.synced} synchronisés, ${result.failed} échecs`);
    return result;
  } catch (error: any) {
    console.error('❌ Erreur générale de synchronisation:', error);
    result.success = false;
    return result;
  }
}

/**
 * Synchronise une photo de lapin vers Supabase Storage
 */
async function syncRabbitPhoto(rabbit: any, userId: string): Promise<void> {
  if (!rabbit.photoUri) {
    return;
  }

  try {
    // Lire le fichier local
    // Note: react-native-fs retourne le chemin du fichier
    // Pour l'upload, on doit convertir en format compatible
    const fileData = await RNFS.readFile(rabbit.photoUri, 'base64');
    
    // Convertir base64 en blob pour Supabase
    // Note: En React Native, on peut utiliser FormData ou convertir différemment
    // Pour l'instant, on utilise une approche simplifiée
    const base64Data = fileData;

    // Convertir base64 en ArrayBuffer pour Supabase
    // Supabase accepte ArrayBuffer, Uint8Array, ou Blob
    const binaryString = atobPolyfill(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Upload vers Supabase Storage
    const uploadResult = await uploadRabbitPhoto(
      userId,
      rabbit.id,
      rabbit.photoUri,
      bytes.buffer
    );

    if (uploadResult.error) {
      throw uploadResult.error;
    }

    // Générer l'URL publique
    const fileName = uploadResult.data?.path.split('/').pop();
    if (fileName) {
      const urlResult = await getPublicImageUrl(userId, rabbit.id, fileName);

      if (urlResult.data?.publicUrl) {
        // Mettre à jour le record avec l'URL
        await database.write(async () => {
          await rabbit.update((r: any) => {
            (r as any).photoUrl = urlResult.data?.publicUrl;
          });
        });
      }
    }
  } catch (error) {
    console.error('Erreur upload photo:', error);
    throw error;
  }
}

/**
 * Synchronise les données depuis Supabase vers WatermelonDB (Download)
 */
export async function syncFromCloud(): Promise<SyncResult> {
  const result: SyncResult = {
    success: true,
    synced: 0,
    failed: 0,
    errors: [],
  };

  // Vérifier la connexion
  if (!(await isOnline())) {
    console.log('📡 Pas de connexion Internet, synchronisation annulée');
    return result;
  }

  // Vérifier l'authentification
  const user = await getCurrentUser();
  if (!user) {
    console.warn('⚠️  Utilisateur non authentifié, synchronisation annulée');
    return result;
  }

  const userId = user.id;

  try {
    // Récupérer le dernier timestamp de synchronisation (à implémenter)
    // Pour l'instant, on récupère tous les enregistrements modifiés dans les dernières 24h
    const lastSyncDate = new Date();
    lastSyncDate.setDate(lastSyncDate.getDate() - 1);

    for (const [localTable, supabaseTable] of Object.entries(TABLE_MAPPING)) {
      try {
        // Récupérer les enregistrements modifiés depuis la dernière sync
        const { data: remoteRecords, error } = await supabaseClient
          .from(supabaseTable)
          .select('*')
          .eq('user_id', userId)
          .gte('updated_at', lastSyncDate.toISOString())
          .order('updated_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (!remoteRecords || remoteRecords.length === 0) {
          continue;
        }

        console.log(`📥 Téléchargement de ${remoteRecords.length} ${localTable}...`);

        const collection = database.collections.get(localTable);

        for (const remoteData of remoteRecords) {
          try {
            // Vérifier si l'enregistrement existe localement
            const existing = await collection.find(remoteData.id);

            if (existing) {
              // Conflit potentiel : comparer les timestamps
              const localUpdatedAt = (existing as any)?._raw?.updated_at ? new Date((existing as any)._raw.updated_at) : new Date(0);
              const remoteUpdatedAt = new Date(remoteData.updated_at);

              if (remoteUpdatedAt > localUpdatedAt) {
                // La version distante est plus récente, mettre à jour
                await database.write(async () => {
                  await existing.update((record: any) => {
                    Object.keys(remoteData).forEach(key => {
                      if (key !== 'id' && key !== 'user_id' && key !== 'created_at') {
                        if (key === 'updated_at') {
                          (record as any)._raw.updated_at = remoteData[key];
                        } else {
                          (record as any)[key] = remoteData[key];
                        }
                      }
                    });
                    (record as any).isSynced = true;
                  });
                });
              }
            } else {
              // Nouvel enregistrement, créer localement
              await database.write(async () => {
                await collection.create((record: any) => {
                  record._raw.id = remoteData.id;
                  Object.keys(remoteData).forEach(key => {
                    if (key !== 'id' && key !== 'user_id') {
                      if (key === 'updated_at' || key === 'created_at') {
                        record[key === 'updated_at' ? 'updatedAt' : 'createdAt'] = new Date(remoteData[key]);
                      } else {
                        record[key] = remoteData[key];
                      }
                    }
                  });
                  record.isSynced = true;
                });
              });
            }

            result.synced++;
          } catch (error: any) {
            console.error(`❌ Erreur sync ${localTable} ${remoteData.id}:`, error);
            result.failed++;
            result.errors.push({
              table: localTable,
              recordId: remoteData.id,
              error: error.message || String(error),
            });
          }
        }
      } catch (error: any) {
        console.error(`❌ Erreur lors du download de la table ${localTable}:`, error);
        result.errors.push({
          table: localTable,
          recordId: 'unknown',
          error: error.message || String(error),
        });
      }
    }

    console.log(`✅ Download terminé: ${result.synced} synchronisés, ${result.failed} échecs`);
    return result;
  } catch (error: any) {
    console.error('❌ Erreur générale de download:', error);
    result.success = false;
    return result;
  }
}

/**
 * Synchronisation complète bidirectionnelle
 */
export async function syncAll(): Promise<{
  upload: SyncResult;
  download: SyncResult;
}> {
  console.log('🔄 Démarrage de la synchronisation complète...');

  // D'abord uploader les données locales
  const uploadResult = await syncToCloud();

  // Ensuite télécharger les données distantes
  const downloadResult = await syncFromCloud();

  return {
    upload: uploadResult,
    download: downloadResult,
  };
}

