/**
 * Client Supabase pour BunnyHub
 * 
 * Ce fichier configure et exporte le client Supabase utilisé dans toute l'application.
 * Le client permet d'accéder à :
 * - Supabase Auth (authentification)
 * - Supabase Database (PostgreSQL)
 * - Supabase Storage (fichiers/images)
 */

import { createClient } from '@supabase/supabase-js';
import Config from 'react-native-config';
import { supabaseStorage } from './storageAdapter';

// Récupération des variables d'environnement depuis react-native-config
const SUPABASE_URL = Config.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = Config.SUPABASE_ANON_KEY || '';

// Vérification que les variables sont définies
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn(
    '⚠️  Supabase URL ou ANON KEY manquants. ' +
    'Créez un fichier .env avec SUPABASE_URL et SUPABASE_ANON_KEY'
  );
}

/**
 * Client Supabase principal
 * 
 * Ce client est utilisé pour toutes les opérations Supabase dans l'application.
 * Il est configuré avec l'URL et la clé anonyme de votre projet Supabase.
 */
export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    // Stockage de la session en local (AsyncStorage)
    storage: supabaseStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

/**
 * Type pour les tables Supabase
 * 
 * Ces types seront générés automatiquement plus tard avec supabase-gen-types
 * Pour l'instant, on les définit manuellement pour avoir l'autocomplétion
 */
export type Database = {
  public: {
    Tables: {
      rabbits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          sex: 'male' | 'female';
          breed: string | null;
          color: string | null;
          birth_date: string | null;
          acquisition_date: string | null;
          status: 'active' | 'sold' | 'dead' | 'retired';
          photo_uri: string | null;
          photo_url: string | null;
          mother_id: string | null;
          father_id: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['rabbits']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['rabbits']['Insert']>;
      };
      matings: {
        Row: {
          id: string;
          user_id: string;
          male_id: string;
          female_id: string;
          mating_date: string;
          expected_birth_date: string;
          actual_birth_date: string | null;
          status: 'planned' | 'pregnant' | 'completed' | 'failed';
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['matings']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['matings']['Insert']>;
      };
      litters: {
        Row: {
          id: string;
          user_id: string;
          mating_id: string;
          birth_date: string;
          total_born: number;
          alive_count: number;
          dead_count: number;
          weaning_date: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['litters']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['litters']['Insert']>;
      };
      tasks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          task_type: 'feeding' | 'cleaning' | 'treatment' | 'vaccination' | 'other';
          due_date: string;
          priority: 'low' | 'medium' | 'high';
          status: 'pending' | 'completed' | 'cancelled';
          recurrence: 'none' | 'daily' | 'weekly' | 'monthly';
          rabbit_id: string | null;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['tasks']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['tasks']['Insert']>;
      };
      events: {
        Row: {
          id: string;
          user_id: string;
          rabbit_id: string;
          event_type: 'birth' | 'death' | 'sale' | 'treatment' | 'vaccination' | 'weight' | 'other';
          event_date: string;
          description: string | null;
          value: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['events']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['events']['Insert']>;
      };
      goals: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          target_value: number;
          current_value: number;
          goal_type: 'rabbit_count' | 'reproduction' | 'sales' | 'other';
          deadline: string;
          status: 'active' | 'completed' | 'cancelled';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['goals']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['goals']['Insert']>;
      };
    };
  };
};

