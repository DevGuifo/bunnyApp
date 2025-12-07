/**
 * Service de gestion des images
 * 
 * Ce service gère :
 * - Compression des images avant stockage
 * - Upload vers Supabase Storage
 * - Cache avec react-native-fast-image
 * - Placeholders et fallbacks
 */

// import ImageResizer from 'react-native-image-resizer';
// Note: react-native-image-resizer nécessite une configuration native
// Pour l'instant, on utilise une compression basique
import { uploadRabbitPhoto, getPublicImageUrl } from '../supabase/storage';
import { getCurrentUser } from '../supabase/auth';
import FastImage from 'react-native-fast-image';
import { atobPolyfill } from '../../utils/atobPolyfill';

export interface ImageOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  format?: 'JPEG' | 'PNG' | 'WEBP';
}

const DEFAULT_OPTIONS: Required<ImageOptions> = {
  maxWidth: 1024,
  maxHeight: 1024,
  quality: 80,
  format: 'JPEG',
};

/**
 * Compresse une image avant stockage
 * 
 * @param imageUri - URI de l'image à compresser
 * @param options - Options de compression
 * @returns URI de l'image compressée
 */
export async function compressImage(
  imageUri: string,
  options: ImageOptions = {}
): Promise<string> {
  try {
    // TODO: Implémenter la compression avec react-native-image-resizer
    // Pour l'instant, on retourne l'URI originale
    // La compression sera gérée côté Supabase Storage si nécessaire
    
    // Si react-native-image-resizer est installé, décommenter ce code :
    /*
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const ImageResizer = require('react-native-image-resizer').default;
    
    const resizedImage = await ImageResizer.createResizedImage(
      imageUri,
      opts.maxWidth,
      opts.maxHeight,
      opts.format,
      opts.quality,
      0,
      undefined,
      false,
      {
        mode: 'contain',
        onlyScaleDown: true,
      }
    );
    
    return resizedImage.uri;
    */
    
    return imageUri;
  } catch (error) {
    console.error('Erreur lors de la compression de l\'image:', error);
    return imageUri;
  }
}

/**
 * Upload une image compressée vers Supabase Storage
 * 
 * @param imageUri - URI locale de l'image
 * @param rabbitId - ID du lapin
 * @param options - Options de compression
 * @returns URL publique de l'image uploadée
 */
export async function uploadCompressedImage(
  imageUri: string,
  rabbitId: string,
  options: ImageOptions = {}
): Promise<string | null> {
  try {
    // Compresser l'image
    const compressedUri = await compressImage(imageUri, options);

    // Récupérer l'utilisateur
    const user = await getCurrentUser();
    if (!user) {
      throw new Error('Utilisateur non authentifié');
    }

    // Lire le fichier compressé
    const RNFS = require('react-native-fs');
    const base64Data = await RNFS.readFile(compressedUri, 'base64');

    // Convertir en ArrayBuffer
    const binaryString = atobPolyfill(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Upload vers Supabase
    const uploadResult = await uploadRabbitPhoto(
      user.id,
      rabbitId,
      compressedUri,
      bytes.buffer
    );

    if (uploadResult.error) {
      throw uploadResult.error;
    }

    // Générer l'URL publique
    const fileName = uploadResult.data?.path.split('/').pop();
    if (fileName) {
      const urlResult = await getPublicImageUrl(user.id, rabbitId, fileName);
      return urlResult.data?.publicUrl || null;
    }

    return null;
  } catch (error) {
    console.error('Erreur lors de l\'upload de l\'image:', error);
    return null;
  }
}

/**
 * Précharge une image dans le cache FastImage
 */
export function preloadImage(uri: string): void {
  try {
    FastImage.preload([
      {
        uri,
        priority: FastImage.priority.normal,
      },
    ]);
  } catch (error) {
    console.error('Erreur lors du préchargement de l\'image:', error);
  }
}

/**
 * Nettoie le cache FastImage
 */
export async function clearImageCache(): Promise<void> {
  try {
    await FastImage.clearMemoryCache();
    await FastImage.clearDiskCache();
  } catch (error) {
    console.error('Erreur lors du nettoyage du cache:', error);
  }
}

/**
 * URI par défaut pour les images de lapins
 */
export const DEFAULT_RABBIT_IMAGE = 'https://via.placeholder.com/300x300?text=Rabbit';

