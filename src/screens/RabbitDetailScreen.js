import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {colors, spacing} from '../theme';

const RabbitDetailScreen = ({route}) => {
  const {rabbitId} = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détail du Lapin</Text>
      <Text style={styles.id}>ID: {rabbitId}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  id: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

export default RabbitDetailScreen;
