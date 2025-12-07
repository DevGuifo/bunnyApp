/**
 * Service de notifications locales avec Notifee
 * 
 * Ce service gère toutes les notifications de l'application :
 * - Notifications pour les tâches
 * - Rappels pour les mises bas imminentes
 * - Notifications personnalisées
 */

import notifee, {
  AndroidImportance,
  AndroidNotificationSetting,
  TriggerType,
  TimestampTrigger,
  RepeatFrequency,
} from '@notifee/react-native';
import { Platform } from 'react-native';

/**
 * Demande les permissions de notification
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    if (Platform.OS === 'android') {
      await notifee.requestPermission();
    } else {
      const settings = await notifee.requestPermission();
      return settings.authorizationStatus >= 1; // Authorized or Provisional
    }
    return true;
  } catch (error) {
    console.error('Erreur lors de la demande de permission:', error);
    return false;
  }
}

/**
 * Vérifie si les notifications sont autorisées
 */
export async function checkNotificationPermissions(): Promise<boolean> {
  try {
    if (Platform.OS === 'android') {
      const settings = await notifee.getNotificationSettings();
      return (settings as any).authorizationStatus === AndroidNotificationSetting.ENABLED;
    } else {
      const settings = await notifee.getNotificationSettings();
      return settings.authorizationStatus >= 1;
    }
  } catch (error) {
    console.error('Erreur lors de la vérification des permissions:', error);
    return false;
  }
}

/**
 * Crée un canal de notification Android (requis pour Android 8+)
 */
export async function createNotificationChannel(): Promise<string> {
  if (Platform.OS !== 'android') {
    return '';
  }

  const channelId = await notifee.createChannel({
    id: 'bunnyhub-default',
    name: 'BunnyHub Notifications',
    importance: AndroidImportance.HIGH,
    sound: 'default',
    vibration: true,
  });

  return channelId;
}

/**
 * Planifie une notification pour une tâche
 */
export async function scheduleTaskNotification(
  taskId: string,
  title: string,
  body: string,
  dueDate: Date,
  priority: 'low' | 'medium' | 'high' = 'medium'
): Promise<string | null> {
  try {
    const hasPermission = await checkNotificationPermissions();
    if (!hasPermission) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        console.warn('Permissions de notification refusées');
        return null;
      }
    }

    const channelId = await createNotificationChannel();

    // Notification 1h avant l'échéance pour les tâches urgentes
    const notificationTime = new Date(dueDate);
    if (priority === 'high') {
      notificationTime.setHours(notificationTime.getHours() - 1);
    } else {
      notificationTime.setHours(notificationTime.getHours() - 0); // Au moment de l'échéance
    }

    // Ne pas planifier si la date est passée
    if (notificationTime < new Date()) {
      return null;
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: notificationTime.getTime(),
    };

    const notificationId = await notifee.createTriggerNotification(
      {
        id: taskId,
        title: `📋 ${title}`,
        body: body || 'Tâche à faire',
        android: {
          channelId,
          importance: priority === 'high' ? AndroidImportance.HIGH : AndroidImportance.DEFAULT,
          pressAction: {
            id: 'default',
          },
        },
        data: {
          type: 'task',
          taskId,
        },
      },
      trigger
    );

    return notificationId;
  } catch (error) {
    console.error('Erreur lors de la planification de la notification:', error);
    return null;
  }
}

/**
 * Planifie une notification pour une mise bas imminente
 */
export async function scheduleBirthNotification(
  matingId: string,
  femaleName: string,
  expectedDate: Date,
  daysBefore: number = 3
): Promise<string | null> {
  try {
    const hasPermission = await checkNotificationPermissions();
    if (!hasPermission) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        return null;
      }
    }

    const channelId = await createNotificationChannel();

    const notificationTime = new Date(expectedDate);
    notificationTime.setDate(notificationTime.getDate() - daysBefore);

    if (notificationTime < new Date()) {
      return null;
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: notificationTime.getTime(),
    };

    const notificationId = await notifee.createTriggerNotification(
      {
        id: `birth-${matingId}-${daysBefore}`,
        title: `🐰 Mise bas imminente`,
        body: `${femaleName} devrait mettre bas dans ${daysBefore} jour(s)`,
        android: {
          channelId,
          importance: AndroidImportance.HIGH,
          pressAction: {
            id: 'default',
          },
        },
        data: {
          type: 'birth',
          matingId,
        },
      },
      trigger
    );

    return notificationId;
  } catch (error) {
    console.error('Erreur lors de la planification de la notification de mise bas:', error);
    return null;
  }
}

/**
 * Planifie une notification quotidienne pour les tâches du jour
 */
export async function scheduleDailyTasksNotification(
  hour: number = 8,
  minute: number = 0
): Promise<string | null> {
  try {
    const hasPermission = await checkNotificationPermissions();
    if (!hasPermission) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        return null;
      }
    }

    const channelId = await createNotificationChannel();

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: new Date().setHours(hour, minute, 0, 0),
      repeatFrequency: RepeatFrequency.DAILY,
    };

    const notificationId = await notifee.createTriggerNotification(
      {
        id: 'daily-tasks',
        title: '📋 Tâches du jour',
        body: 'N\'oubliez pas de vérifier vos tâches quotidiennes',
        android: {
          channelId,
          importance: AndroidImportance.DEFAULT,
          pressAction: {
            id: 'default',
          },
        },
        data: {
          type: 'daily-tasks',
        },
      },
      trigger
    );

    return notificationId;
  } catch (error) {
    console.error('Erreur lors de la planification de la notification quotidienne:', error);
    return null;
  }
}

/**
 * Annule une notification planifiée
 */
export async function cancelNotification(notificationId: string): Promise<void> {
  try {
    await notifee.cancelNotification(notificationId);
  } catch (error) {
    console.error('Erreur lors de l\'annulation de la notification:', error);
  }
}

/**
 * Annule toutes les notifications
 */
export async function cancelAllNotifications(): Promise<void> {
  try {
    await notifee.cancelAllNotifications();
  } catch (error) {
    console.error('Erreur lors de l\'annulation de toutes les notifications:', error);
  }
}

/**
 * Affiche une notification immédiate
 */
export async function displayNotification(
  title: string,
  body: string,
  data?: Record<string, any>
): Promise<string> {
  try {
    const hasPermission = await checkNotificationPermissions();
    if (!hasPermission) {
      await requestNotificationPermissions();
    }

    const channelId = await createNotificationChannel();

    const notificationId = await notifee.displayNotification({
      title,
      body,
      android: {
        channelId,
        importance: AndroidImportance.DEFAULT,
        pressAction: {
          id: 'default',
        },
      },
      data,
    });

    return notificationId;
  } catch (error) {
    console.error('Erreur lors de l\'affichage de la notification:', error);
    return '';
  }
}

