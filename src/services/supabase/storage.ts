/**
 * Service Supabase Storage pour la gestion des images
 * 
 * Ce service gère :
 * - Upload d'images vers Supabase Storage
 * - Génération d'URLs publiques signées
 * - Suppression d'images
 * - Gestion du bucket rabbit-photos
 */

import { supabaseClient } from './client';

const BUCKET_NAME = 'rabbit-photos';

/**
 * Upload une image vers Supabase Storage
 * 
 * @param userId - ID de l'utilisateur (pour organiser les fichiers)
 * @param rabbitId - ID du lapin
 * @param filePath - Chemin local du fichier image
 * @param fileData - Données du fichier (Blob, File, ou ArrayBuffer)
 * @returns URL publique de l'image si succès, erreur sinon
 */
export async function uploadRabbitPhoto(
  userId: string,
  rabbitId: string,
  filePath: string,
  fileData: Blob | File | ArrayBuffer
): Promise<{ data: { path: string } | null; error: Error | null }> {
  try {
    // Chemin dans le bucket : {user_id}/{rabbit_id}/{timestamp}.jpg
    const timestamp = Date.now();
    const fileName = `${timestamp}.jpg`;
    const storagePath = `${userId}/${rabbitId}/${fileName}`;

    const { data, error } = await supabaseClient.storage
      .from(BUCKET_NAME)
      .upload(storagePath, fileData, {
        contentType: 'image/jpeg',
        upsert: false, // Ne pas écraser si existe déjà
      });

    if (error) {
      console.error('Erreur lors de l\'upload:', error);
      return { data: null, error };
    }

    return { data, error: null };
  } catch (error) {
    console.error('Erreur lors de l\'upload de l\'image:', error);
    return {
      data: null,
      error: error as Error,
    };
  }
}

/**
 * Génère une URL publique signée pour une image
 * 
 * @param userId - ID de l'utilisateur
 * @param rabbitId - ID du lapin
 * @param fileName - Nom du fichier
 * @param expiresIn - Durée de validité en secondes (défaut: 24h = 86400)
 * @returns URL signée si succès, erreur sinon
 */
export async function getPublicImageUrl(
  userId: string,
  rabbitId: string,
  fileName: string,
  expiresIn: number = 86400
): Promise<{ data: { publicUrl: string } | null; error: Error | null }> {
  try {
    const storagePath = `${userId}/${rabbitId}/${fileName}`;

    const { data, error } = await supabaseClient.storage
      .from(BUCKET_NAME)
      .createSignedUrl(storagePath, expiresIn);

    if (error) {
      console.error('Erreur lors de la génération de l\'URL:', error);
      return { data: null, error };
    }

    return {
      data: data ? { publicUrl: data.signedUrl } : null,
      error: null,
    };
  } catch (error) {
    console.error('Erreur lors de la génération de l\'URL:', error);
    return {
      data: null,
      error: error as Error,
    };
  }
}

/**
 * Supprime une image du Storage
 * 
 * @param userId - ID de l'utilisateur
 * @param rabbitId - ID du lapin
 * @param fileName - Nom du fichier à supprimer
 * @returns Succès ou erreur
 */
export async function deleteRabbitPhoto(
  userId: string,
  rabbitId: string,
  fileName: string
): Promise<{ data: { success: boolean } | null; error: Error | null }> {
  try {
    const storagePath = `${userId}/${rabbitId}/${fileName}`;

    const { data, error } = await supabaseClient.storage
      .from(BUCKET_NAME)
      .remove([storagePath]);

    if (error) {
      console.error('Erreur lors de la suppression:', error);
      return { data: null, error };
    }

    return { data: { success: true }, error: null };
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'image:', error);
    return {
      data: null,
      error: error as Error,
    };
  }
}

/**
 * Récupère toutes les images d'un lapin
 * 
 * @param userId - ID de l'utilisateur
 * @param rabbitId - ID du lapin
 * @returns Liste des fichiers si succès, erreur sinon
 */
export async function listRabbitPhotos(
  userId: string,
  rabbitId: string
): Promise<{ data: { files: any[] } | null; error: Error | null }> {
  try {
    const folderPath = `${userId}/${rabbitId}`;

    const { data, error } = await supabaseClient.storage
      .from(BUCKET_NAME)
      .list(folderPath, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'created_at', order: 'desc' },
      });

    if (error) {
      console.error('Erreur lors de la liste des images:', error);
      return { data: null, error };
    }

    return {
      data: data ? { files: data } : null,
      error: null,
    };
  } catch (error) {
    console.error('Erreur lors de la liste des images:', error);
    return {
      data: null,
      error: error as Error,
    };
  }
}

