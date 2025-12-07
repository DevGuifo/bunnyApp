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
import { enableAutoSync } from './src/services/sync/autoSync';

function App() {
  useEffect(() => {
    // Initialiser la base de données avec des données de démonstration
    seedDatabase();

    // Activer la synchronisation automatique (toutes les 5 minutes)
    enableAutoSync(5);

    // Nettoyer à la fermeture
    return () => {
      // La fonction disableAutoSync sera appelée automatiquement
    };
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
