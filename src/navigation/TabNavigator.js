import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../theme';

// Import des écrans (nous allons les créer ensuite)
import DashboardScreen from '../screens/DashboardScreen';
import RabbitsListScreen from '../screens/RabbitsListScreen';
import MatingsScreen from '../screens/MatingsScreen';
// Les écrans peuvent être en .tsx ou .js
import TasksScreen from '../screens/TasksScreen';
import MoreScreen from '../screens/MoreScreen';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.surface,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Rabbits"
        component={RabbitsListScreen}
        options={{
          title: 'Lapins',
          tabBarIcon: ({ color, size }) => (
            <Icon name="rabbit" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Matings"
        component={MatingsScreen}
        options={{
          title: 'Reproduction',
          tabBarIcon: ({ color, size }) => (
            <Icon name="heart-multiple" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{
          title: 'Tâches',
          tabBarIcon: ({ color, size }) => (
            <Icon name="clipboard-check-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          title: 'Plus',
          tabBarIcon: ({ color, size }) => (
            <Icon name="dots-horizontal" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
