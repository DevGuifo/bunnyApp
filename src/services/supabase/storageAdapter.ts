/**
 * Adaptateur de stockage pour Supabase Auth
 * 
 * Ce fichier configure AsyncStorage pour stocker la session Supabase
 * de manière persistante sur l'appareil.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Adaptateur de stockage personnalisé pour Supabase
 * Utilise AsyncStorage pour persister la session
 */
export const supabaseStorage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error('Erreur lors de la lecture AsyncStorage:', error);
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error('Erreur lors de l\'écriture AsyncStorage:', error);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Erreur lors de la suppression AsyncStorage:', error);
    }
  },
};

