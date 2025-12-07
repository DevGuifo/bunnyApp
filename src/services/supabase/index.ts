/**
 * Point d'entrée pour tous les services Supabase
 * 
 * Ce fichier exporte tous les services Supabase de manière centralisée
 * pour faciliter les imports dans le reste de l'application.
 */

export { supabaseClient } from './client';
export type { Database } from './client';

export * from './auth';
export * from './storage';

