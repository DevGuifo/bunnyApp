import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EmptyState } from '../components/EmptyState';
import { colors } from '../theme';

const MatingsScreen = () => {
  return (
    <View style={styles.container}>
      <EmptyState
        icon="💕"
        title="Reproduction"
        message="Gérez les accouplements et suivez les gestations"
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

export default MatingsScreen;
