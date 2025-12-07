/**
 * Écran de gestion des tâches avec notifications
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useTasks, useTodayTasks, useOverdueTasks, useTasksStats } from '../hooks';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing, typography, borderRadius } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format, isToday, isPast } from 'date-fns';
import { scheduleTaskNotification } from '../services/notifications';
import { database } from '../database';

interface TasksScreenProps {
  navigation: any;
}

const TasksScreen: React.FC<TasksScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'completed' | 'overdue'>('today');
  const [refreshing, setRefreshing] = useState(false);

  const allTasks = useTasks();
  const todayTasks = useTodayTasks();
  const overdueTasks = useOverdueTasks();
  const stats = useTasksStats();

  // Planifier les notifications pour les nouvelles tâches
  useEffect(() => {
    const setupNotifications = async () => {
      const pendingTasks = allTasks.filter(
        (task: any) => task.status === 'pending' && !task.completedAt
      );

      for (const task of pendingTasks) {
        try {
          await scheduleTaskNotification(
            task.id,
            task.title,
            task.description || '',
            task.dueDate,
            task.priority
          );
        } catch (error) {
          console.error('Erreur planification notification:', error);
        }
      }
    };

    setupNotifications();
  }, [allTasks.length]);

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getFilteredTasks = () => {
    switch (activeTab) {
      case 'today':
        return todayTasks;
      case 'overdue':
        return overdueTasks;
      case 'completed':
        return allTasks.filter((t: any) => t.status === 'completed');
      case 'upcoming':
        return allTasks.filter(
          (t: any) =>
            t.status === 'pending' &&
            !isToday(t.dueDate) &&
            !isPast(t.dueDate)
        );
      default:
        return [];
    }
  };

  const handleToggleComplete = async (task: any) => {
    try {
      await database.write(async () => {
        await task.update((t: any) => {
          if (t.status === 'completed') {
            t.status = 'pending';
            t.completedAt = null;
          } else {
            t.status = 'completed';
            t.completedAt = new Date();
          }
          t.isSynced = false;
        });
      });
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return colors.error;
      case 'medium':
        return colors.warning;
      default:
        return colors.success;
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'feeding':
        return 'food';
      case 'cleaning':
        return 'broom';
      case 'treatment':
        return 'medical-bag';
      case 'vaccination':
        return 'needle';
      default:
        return 'clipboard-check';
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <View style={styles.container}>
      {/* Statistiques */}
      <View style={styles.statsContainer}>
        <Card style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.today}</Text>
            <Text style={styles.statLabel}>Aujourd'hui</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.error }]}>
              {stats.overdue}
            </Text>
            <Text style={styles.statLabel}>En retard</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.pending}</Text>
            <Text style={styles.statLabel}>En attente</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Terminées</Text>
          </View>
        </Card>
      </View>

      {/* Onglets */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'today' && styles.tabActive]}
            onPress={() => setActiveTab('today')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'today' && styles.tabTextActive,
              ]}
            >
              Aujourd'hui
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'upcoming' && styles.tabTextActive,
              ]}
            >
              À venir
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'overdue' && styles.tabActive]}
            onPress={() => setActiveTab('overdue')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'overdue' && styles.tabTextActive,
              ]}
            >
              En retard
            </Text>
            {stats.overdue > 0 && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>{stats.overdue}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'completed' && styles.tabActive]}
            onPress={() => setActiveTab('completed')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'completed' && styles.tabTextActive,
              ]}
            >
              Terminées
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Liste des tâches */}
      <ScrollView
        style={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredTasks.length === 0 ? (
          <EmptyState
            icon="clipboard-check"
            title={`Aucune tâche ${activeTab === 'today' ? "aujourd'hui" : activeTab === 'overdue' ? 'en retard' : activeTab === 'completed' ? 'terminée' : 'à venir'}`}
            message={
              activeTab === 'completed'
                ? 'Aucune tâche terminée pour le moment'
                : 'Créez votre première tâche pour commencer'
            }
            actionLabel="Créer une tâche"
            onAction={() => navigation.navigate('AddTask')}
            action={null}
          />
        ) : (
          filteredTasks.map((task: any) => (
            <TouchableOpacity
              key={task.id}
              onPress={() => navigation.navigate('TaskDetail', { taskId: task.id })}
            >
              <Card style={styles.taskCard}>
                <View style={styles.taskHeader}>
                  <TouchableOpacity
                    style={styles.checkbox}
                    onPress={() => handleToggleComplete(task)}
                  >
                    <Icon
                      name={
                        task.status === 'completed'
                          ? 'check-circle'
                          : 'circle-outline'
                      }
                      size={24}
                      color={
                        task.status === 'completed'
                          ? colors.success
                          : colors.border
                      }
                    />
                  </TouchableOpacity>
                  <View style={styles.taskContent}>
                    <Text
                      style={[
                        styles.taskTitle,
                        task.status === 'completed' && styles.taskTitleCompleted,
                      ]}
                    >
                      {task.title}
                    </Text>
                    {task.description && (
                      <Text style={styles.taskDescription} numberOfLines={2}>
                        {task.description}
                      </Text>
                    )}
                  </View>
                  <Badge
                    label={task.priority}
                    color={getPriorityColor(task.priority)}
                    style={{}}
                  />
                </View>
                <View style={styles.taskFooter}>
                  <View style={styles.taskMeta}>
                    <Icon
                      name={getTaskTypeIcon(task.taskType)}
                      size={16}
                      color={colors.textSecondary}
                    />
                    <Text style={styles.taskMetaText}>
                      {task.taskType === 'feeding'
                        ? 'Alimentation'
                        : task.taskType === 'cleaning'
                        ? 'Nettoyage'
                        : task.taskType === 'treatment'
                        ? 'Traitement'
                        : task.taskType === 'vaccination'
                        ? 'Vaccination'
                        : 'Autre'}
                    </Text>
                  </View>
                  <View style={styles.taskDate}>
                    <Icon
                      name="calendar"
                      size={16}
                      color={
                        isPast(task.dueDate) && task.status !== 'completed'
                          ? colors.error
                          : colors.textSecondary
                      }
                    />
                    <Text
                      style={[
                        styles.taskDateText,
                        isPast(task.dueDate) &&
                          task.status !== 'completed' &&
                          styles.taskDateOverdue,
                      ]}
                    >
                      {isToday(task.dueDate)
                        ? "Aujourd'hui"
                        : format(task.dueDate, 'dd/MM/yyyy')}
                    </Text>
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Bouton flottant */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Icon name="plus" size={28} color={colors.surface} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statsContainer: {
    padding: spacing.m,
    paddingBottom: spacing.s,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tabsContainer: {
    paddingHorizontal: spacing.m,
    paddingBottom: spacing.s,
  },
  tab: {
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    marginRight: spacing.s,
    borderRadius: borderRadius.medium,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.surface,
  },
  tabBadge: {
    marginLeft: spacing.xs,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  tabBadgeText: {
    ...typography.caption,
    color: colors.surface,
    fontSize: 10,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
  },
  taskCard: {
    margin: spacing.m,
    marginBottom: spacing.s,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.m,
  },
  checkbox: {
    marginRight: spacing.m,
    marginTop: spacing.xs,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  taskDescription: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskMetaText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  taskDate: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskDateText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  taskDateOverdue: {
    color: colors.error,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: spacing.m,
    bottom: spacing.m,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default TasksScreen;

