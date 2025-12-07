/**
 * Écran "Plus" avec options supplémentaires
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Card } from '../components/Card';
import { colors, spacing, typography } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSync } from '../hooks';
import { exportAndShareJSON } from '../services/export';
import { format } from 'date-fns';

interface MoreScreenProps {
  navigation: any;
}

const MoreScreen: React.FC<MoreScreenProps> = ({ navigation }) => {
  const { isSyncing, syncAll, lastSync, error } = useSync();
  const [isExporting, setIsExporting] = useState(false);

  const handleSync = async () => {
    try {
      const result = await syncAll();
      Alert.alert(
        'Synchronisation terminée',
        `Upload: ${result.upload.synced} enregistrements\nDownload: ${result.download.synced} enregistrements`
      );
    } catch (err) {
      Alert.alert('Erreur', 'Impossible de synchroniser les données');
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const success = await exportAndShareJSON();
      if (!success) {
        Alert.alert('Erreur', 'Impossible d\'exporter les données');
      }
    } catch (err) {
      Alert.alert('Erreur', 'Erreur lors de l\'export');
    } finally {
      setIsExporting(false);
    }
  };

  const menuItems = [
    {
      icon: 'target',
      title: 'Objectifs',
      screen: 'Goals',
      onPress: () => navigation.navigate('Goals'),
    },
    {
      icon: 'chart-bar',
      title: 'Statistiques',
      screen: 'Statistics',
      onPress: () => {
        // TODO: Implémenter l'écran Statistiques
        Alert.alert('Info', 'Écran Statistiques à venir');
      },
    },
    {
      icon: 'sync',
      title: 'Synchroniser',
      screen: 'Sync',
      onPress: handleSync,
      badge: isSyncing ? 'loading' : null,
    },
    {
      icon: 'download',
      title: 'Exporter les données',
      screen: 'Export',
      onPress: handleExport,
      badge: isExporting ? 'loading' : null,
    },
    {
      icon: 'cog-outline',
      title: 'Paramètres',
      screen: 'Settings',
      onPress: () => {
        // TODO: Implémenter l'écran Paramètres
        Alert.alert('Info', 'Écran Paramètres à venir');
      },
    },
    {
      icon: 'information-outline',
      title: 'À propos',
      screen: 'About',
      onPress: () => {
        // TODO: Implémenter l'écran À propos
        Alert.alert(
          'BunnyHub',
          'Application de gestion d\'élevage cunicole\n\nVersion 1.0.0'
        );
      },
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
              ]}
              onPress={item.onPress}
              disabled={item.badge === 'loading'}
            >
              <Icon name={item.icon} size={24} color={colors.primary} />
              <Text style={styles.menuText}>{item.title}</Text>
              {item.badge === 'loading' ? (
                <ActivityIndicator size="small" color={colors.primary} />
              ) : (
                <Icon
                  name="chevron-right"
                  size={24}
                  color={colors.textSecondary}
                />
              )}
            </TouchableOpacity>
          ))}
        </Card>

        {/* Statut de synchronisation */}
        {lastSync && (
          <Card style={styles.syncCard}>
            <View style={styles.syncInfo}>
              <Icon name="sync" size={20} color={colors.textSecondary} />
              <Text style={styles.syncText}>
                Dernière sync: {format(lastSync, 'dd/MM/yyyy HH:mm')}
              </Text>
            </View>
            {error && (
              <Text style={styles.syncError}>Erreur: {error}</Text>
            )}
          </Card>
        )}

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
          <Text style={styles.copyrightText}>BunnyHub © 2024</Text>
        </View>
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
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.m,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuText: {
    flex: 1,
    ...typography.body,
    color: colors.textPrimary,
    marginLeft: spacing.m,
  },
  syncCard: {
    marginTop: spacing.m,
  },
  syncInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  syncText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.s,
  },
  syncError: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.s,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingVertical: spacing.l,
  },
  versionText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  copyrightText: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default MoreScreen;

