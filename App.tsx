/**
 * BunnyHub - Application de Gestion d'Élevage Cunicole
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation';
import { colors } from './src/theme';
import { seedDatabase } from './src/utils/seedDatabase';

function App() {
  useEffect(() => {
    // Initialiser la base de données avec des données de démonstration
    seedDatabase();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
