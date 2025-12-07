import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme';

const TasksScreen = () => {
  return (
    <View style={styles.container}>
      <EmptyState
        icon="📋"
        title="Tâches"
        message="Organisez vos tâches quotidiennes et rappels"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default TasksScreen;
