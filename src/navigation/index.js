import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './TabNavigator';
import AddRabbitScreen from '../screens/AddRabbitScreen';
import RabbitDetailScreen from '../screens/RabbitDetailScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.surface,
        }}
      >
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="AddRabbit"
          component={AddRabbitScreen}
          options={{ 
            title: 'Ajouter un Lapin',
            headerBackTitle: 'Retour',
          }}
        />
        <Stack.Screen
          name="RabbitDetail"
          component={RabbitDetailScreen}
          options={{ 
            title: 'Détail du Lapin',
            headerBackTitle: 'Retour',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
