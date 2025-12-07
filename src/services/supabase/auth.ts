/**
 * Service d'authentification Supabase
 * 
 * Ce service gère toutes les opérations d'authentification :
 * - Connexion (email/password)
 * - Inscription
 * - Déconnexion
 * - Gestion de la session
 * - Récupération de l'utilisateur actuel
 */

import { supabaseClient } from './client';
import type { AuthError, Session, User } from '@supabase/supabase-js';

export interface SignUpCredentials {
  email: string;
  password: string;
  metadata?: Record<string, any>;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

/**
 * Inscription d'un nouvel utilisateur
 * 
 * @param credentials - Email et mot de passe
 * @returns Session et utilisateur si succès, erreur sinon
 */
export async function signUp(credentials: SignUpCredentials): Promise<{
  data: { user: User | null; session: Session | null } | null;
  error: AuthError | null;
}> {
  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        data: credentials.metadata || {},
      },
    });

    return { data, error };
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    return {
      data: null,
      error: error as AuthError,
    };
  }
}

/**
 * Connexion d'un utilisateur existant
 * 
 * @param credentials - Email et mot de passe
 * @returns Session et utilisateur si succès, erreur sinon
 */
export async function signIn(credentials: SignInCredentials): Promise<{
  data: { user: User | null; session: Session | null } | null;
  error: AuthError | null;
}> {
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    return { data, error };
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    return {
      data: null,
      error: error as AuthError,
    };
  }
}

/**
 * Déconnexion de l'utilisateur actuel
 * 
 * @returns Erreur si échec, null si succès
 */
export async function signOut(): Promise<{ error: AuthError | null }> {
  try {
    const { error } = await supabaseClient.auth.signOut();
    return { error };
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
    return {
      error: error as AuthError,
    };
  }
}

/**
 * Récupère l'utilisateur actuellement connecté
 * 
 * @returns Utilisateur si connecté, null sinon
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data: { user } } = await supabaseClient.auth.getUser();
    return user;
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'utilisateur:', error);
    return null;
  }
}

/**
 * Récupère la session actuelle
 * 
 * @returns Session si active, null sinon
 */
export async function getCurrentSession(): Promise<Session | null> {
  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    return session;
  } catch (error) {
    console.error('Erreur lors de la récupération de la session:', error);
    return null;
  }
}

/**
 * Écoute les changements d'état d'authentification
 * 
 * @param callback - Fonction appelée à chaque changement (session, utilisateur)
 * @returns Fonction pour désabonner l'écoute
 */
export function onAuthStateChange(
  callback: (session: Session | null, user: User | null) => void
): { data: { subscription: { unsubscribe: () => void } } } {
  return supabaseClient.auth.onAuthStateChange((_event, session) => {
    callback(session, session?.user ?? null);
  });
}

/**
 * Vérifie si un utilisateur est actuellement connecté
 * 
 * @returns true si connecté, false sinon
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getCurrentSession();
  return session !== null;
}

