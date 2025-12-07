/**
 * Hook pour récupérer et observer les événements
 */

import useObservable from '../utils/useObservable';
import { database } from '../database';
import { Q } from '@nozbe/watermelondb';

export interface UseEventsOptions {
  rabbitId?: string;
  eventType?: 'birth' | 'death' | 'sale' | 'treatment' | 'vaccination' | 'weight' | 'other';
  dateFrom?: Date;
  dateTo?: Date;
}

/**
 * Hook pour récupérer la liste des événements
 */
export function useEvents(options: UseEventsOptions = {}) {
  const { rabbitId, eventType, dateFrom, dateTo } = options;

  const eventsQuery = database.collections
    .get('events')
    .query(
      ...(rabbitId ? [Q.where('rabbit_id', rabbitId)] : []),
      ...(eventType ? [Q.where('event_type', eventType)] : []),
      ...(dateFrom ? [Q.where('event_date', Q.gte(dateFrom.toISOString().split('T')[0]))] : []),
      ...(dateTo ? [Q.where('event_date', Q.lte(dateTo.toISOString().split('T')[0]))] : []),
      Q.sortBy('event_date', Q.desc),
    );

  return useObservable(eventsQuery.observe()) || [];
}

/**
 * Hook pour récupérer un événement par son ID
 */
export function useEvent(eventId: string | null | undefined) {
  if (!eventId) {
    return null;
  }

  const eventQuery = database.collections
    .get('events')
    .findAndObserve(eventId);

  return useObservable(eventQuery);
}

/**
 * Hook pour récupérer les événements récents (30 derniers jours)
 */
export function useRecentEvents() {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  return useEvents({
    dateFrom: thirtyDaysAgo,
  });
}

