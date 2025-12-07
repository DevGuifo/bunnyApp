import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing, typography } from '../theme';

export const Badge = ({ label, type = 'default', style, color }) => {
  const getBadgeColor = () => {
    switch (type) {
      case 'active':
        return colors.statusActive;
      case 'sold':
        return colors.statusSold;
      case 'dead':
        return colors.statusDead;
      case 'retired':
        return colors.statusRetired;
      case 'high':
        return colors.priorityHigh;
      case 'medium':
        return colors.priorityMedium;
      case 'low':
        return colors.priorityLow;
      default:
        return colors.primary;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: color || getBadgeColor() }, style]}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.s,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.small,
    alignSelf: 'flex-start',
  },
  text: {
    color: colors.surface,
    ...typography.small,
    fontWeight: '600',
  },
});
