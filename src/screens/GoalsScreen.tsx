/**
 * Écran de liste des objectifs
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useGoals, useGoalsStats } from '../hooks';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing, typography, borderRadius } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { format } from 'date-fns';

interface GoalsScreenProps {
  navigation: any;
}

const GoalsScreen: React.FC<GoalsScreenProps> = ({ navigation }) => {
  const goals = useGoals();
  const stats = useGoalsStats();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return colors.success;
    if (progress >= 50) return colors.warning;
    return colors.error;
  };

  const getGoalTypeIcon = (type: string) => {
    switch (type) {
      case 'rabbit_count':
        return 'rabbit';
      case 'reproduction':
        return 'heart-multiple';
      case 'sales':
        return 'cash';
      default:
        return 'target';
    }
  };

  const getGoalTypeLabel = (type: string) => {
    switch (type) {
      case 'rabbit_count':
        return 'Nombre de lapins';
      case 'reproduction':
        return 'Reproduction';
      case 'sales':
        return 'Ventes';
      default:
        return 'Autre';
    }
  };

  return (
    <View style={styles.container}>
      {/* Statistiques */}
      <View style={styles.statsContainer}>
        <Card style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.active}</Text>
            <Text style={styles.statLabel}>Actifs</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Terminés</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.error }]}>
              {stats.overdue}
            </Text>
            <Text style={styles.statLabel}>En retard</Text>
          </View>
        </Card>
      </View>

      {/* Liste des objectifs */}
      <ScrollView
        style={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {goals.length === 0 ? (
          <EmptyState
            icon="target"
            title="Aucun objectif"
            message="Créez votre premier objectif pour suivre votre progression"
            actionLabel="Créer un objectif"
            onAction={() => navigation.navigate('AddGoal')}
            action={null}
          />
        ) : (
          goals.map((goal: any) => {
            const progress = goal.targetValue > 0
              ? Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100))
              : 0;
            const isCompleted = goal.status === 'completed' || progress >= 100;
            const isOverdue = goal.status === 'active' && new Date() > goal.deadline;

            return (
              <TouchableOpacity
                key={goal.id}
                onPress={() => navigation.navigate('GoalDetail', { goalId: goal.id })}
              >
                <Card style={styles.goalCard}>
                  <View style={styles.goalHeader}>
                    <View style={styles.goalHeaderLeft}>
                      <Icon
                        name={getGoalTypeIcon(goal.goalType)}
                        size={24}
                        color={colors.primary}
                      />
                      <View style={styles.goalTitleContainer}>
                        <Text style={styles.goalTitle}>{goal.title}</Text>
                        <Text style={styles.goalType}>
                          {getGoalTypeLabel(goal.goalType)}
                        </Text>
                      </View>
                    </View>
                    <Badge
                      label={goal.status === 'completed' ? 'Terminé' : goal.status === 'cancelled' ? 'Annulé' : 'Actif'}
                      color={
                        goal.status === 'completed'
                          ? colors.success
                          : goal.status === 'cancelled'
                          ? colors.textSecondary
                          : colors.primary
                      }
                      style={{}}
                    />
                  </View>

                  <View style={styles.progressContainer}>
                    <View style={styles.progressInfo}>
                      <Text style={styles.progressText}>
                        {goal.currentValue} / {goal.targetValue}
                      </Text>
                      <Text style={styles.progressPercent}>{progress}%</Text>
                    </View>
                    <View style={styles.progressBar}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${progress}%`,
                            backgroundColor: getProgressColor(progress),
                          },
                        ]}
                      />
                    </View>
                  </View>

                  <View style={styles.goalFooter}>
                    <View style={styles.deadlineContainer}>
                      <Icon
                        name="calendar"
                        size={16}
                        color={isOverdue ? colors.error : colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.deadlineText,
                          isOverdue && styles.deadlineOverdue,
                        ]}
                      >
                        {format(goal.deadline, 'dd/MM/yyyy')}
                      </Text>
                    </View>
                    {isOverdue && (
                      <Badge label="En retard" color={colors.error} style={{}} />
                    )}
                  </View>
                </Card>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Bouton flottant */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddGoal')}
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
  listContainer: {
    flex: 1,
  },
  goalCard: {
    margin: spacing.m,
    marginBottom: spacing.s,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  goalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  goalTitleContainer: {
    marginLeft: spacing.m,
    flex: 1,
  },
  goalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  goalType: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  progressContainer: {
    marginBottom: spacing.m,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.s,
  },
  progressText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  progressPercent: {
    ...typography.body,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: borderRadius.small,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.small,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deadlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deadlineText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  deadlineOverdue: {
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

export default GoalsScreen;

