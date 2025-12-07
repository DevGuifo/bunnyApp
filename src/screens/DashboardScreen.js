import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { database } from '../database';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { colors, spacing, typography } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Q } from '@nozbe/watermelondb';

const DashboardScreen = ({ navigation }) => {
  const [stats, setStats] = useState({
    totalRabbits: 0,
    maleCount: 0,
    femaleCount: 0,
    activeMatings: 0,
    pendingTasks: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      const rabbitsCollection = database.collections.get('rabbits');
      const matingsCollection = database.collections.get('matings');
      const tasksCollection = database.collections.get('tasks');

      const allRabbits = await rabbitsCollection
        .query(Q.where('status', 'active'))
        .fetch();

      const males = allRabbits.filter(r => r.sex === 'male');
      const females = allRabbits.filter(r => r.sex === 'female');

      const activeMatings = await matingsCollection
        .query(Q.where('status', Q.oneOf(['planned', 'pregnant'])))
        .fetchCount();

      const pendingTasks = await tasksCollection
        .query(Q.where('status', 'pending'))
        .fetchCount();

      setStats({
        totalRabbits: allRabbits.length,
        maleCount: males.length,
        femaleCount: females.length,
        activeMatings,
        pendingTasks,
      });
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques:', error);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.content}>
        {/* Statistiques rapides */}
        <Card style={styles.statsCard}>
          <Text style={styles.sectionTitle}>Mon Élevage</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="rabbit" size={32} color={colors.primary} />
              <Text style={styles.statValue}>{stats.totalRabbits}</Text>
              <Text style={styles.statLabel}>Lapins actifs</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="gender-male" size={32} color={colors.secondary} />
              <Text style={styles.statValue}>{stats.maleCount}</Text>
              <Text style={styles.statLabel}>Mâles</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="gender-female" size={32} color={colors.error} />
              <Text style={styles.statValue}>{stats.femaleCount}</Text>
              <Text style={styles.statLabel}>Femelles</Text>
            </View>
          </View>
        </Card>

        {/* Alertes et notifications */}
        <Card style={styles.alertsCard}>
          <Text style={styles.sectionTitle}>Alertes</Text>
          <TouchableOpacity
            style={styles.alertItem}
            onPress={() => navigation.navigate('Matings')}
          >
            <Icon name="heart-multiple" size={24} color={colors.primary} />
            <View style={styles.alertContent}>
              <Text style={styles.alertText}>
                {stats.activeMatings} gestation(s) en cours
              </Text>
            </View>
            <Icon name="chevron-right" size={24} color={colors.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.alertItem}
            onPress={() => navigation.navigate('Tasks')}
          >
            <Icon name="clipboard-check" size={24} color={colors.warning} />
            <View style={styles.alertContent}>
              <Text style={styles.alertText}>
                {stats.pendingTasks} tâche(s) en attente
              </Text>
            </View>
            <Icon name="chevron-right" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </Card>

        {/* Actions rapides */}
        <Card style={styles.actionsCard}>
          <Text style={styles.sectionTitle}>Actions Rapides</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Rabbits')}
            >
              <Icon name="plus-circle" size={48} color={colors.primary} />
              <Text style={styles.actionLabel}>Ajouter un lapin</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Tasks')}
            >
              <Icon name="clipboard-plus" size={48} color={colors.secondary} />
              <Text style={styles.actionLabel}>Nouvelle tâche</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Matings')}
            >
              <Icon name="heart-plus" size={48} color={colors.error} />
              <Text style={styles.actionLabel}>Accouplement</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.m,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.m,
  },
  statsCard: {
    marginBottom: spacing.m,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h1,
    color: colors.textPrimary,
    marginTop: spacing.s,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  alertsCard: {
    marginBottom: spacing.m,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  alertContent: {
    flex: 1,
    marginLeft: spacing.m,
  },
  alertText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  actionsCard: {
    marginBottom: spacing.m,
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: spacing.m,
  },
  actionLabel: {
    ...typography.caption,
    color: colors.textPrimary,
    marginTop: spacing.s,
    textAlign: 'center',
  },
});

export default DashboardScreen;
