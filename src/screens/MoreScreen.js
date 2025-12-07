import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { colors, spacing, typography } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const MoreScreen = () => {
  const menuItems = [
    { icon: 'target', title: 'Objectifs', screen: 'Goals' },
    { icon: 'chart-bar', title: 'Statistiques', screen: 'Statistics' },
    { icon: 'cog-outline', title: 'Paramètres', screen: 'Settings' },
    { icon: 'information-outline', title: 'À propos', screen: 'About' },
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
              onPress={() => {}}
            >
              <Icon name={item.icon} size={24} color={colors.primary} />
              <Text style={styles.menuText}>{item.title}</Text>
              <Icon
                name="chevron-right"
                size={24}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          ))}
        </Card>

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
