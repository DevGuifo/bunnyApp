import { TextStyle } from 'react-native';

export const colors = {
  primary: '#4CAF50',
  secondary: '#FF9800',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#F44336',
  warning: '#FFC107',
  success: '#4CAF50',
  info: '#2196F3',
  text: '#212121',
  textPrimary: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  disabled: '#BDBDBD',
  statusActive: '#4CAF50',
  statusSold: '#2196F3',
  statusDead: '#F44336',
  statusRetired: '#9E9E9E',
  priorityLow: '#4CAF50',
  priorityMedium: '#FF9800',
  priorityHigh: '#F44336',
} as const;

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
} as const;

type TypographyVariant = TextStyle;

export const typography: Record<string, TypographyVariant> = {
  h1: {
    fontSize: 24,
    fontWeight: '700' as any,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600' as any,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as any,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as any,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as any,
  },
  small: {
    fontSize: 12,
    fontWeight: '400' as any,
  },
  sizes: {
    tiny: 10,
    small: 12,
    medium: 16,
    large: 20,
    extraLarge: 24,
  } as any,
  weights: {
    normal: '400',
    semiBold: '600',
    bold: '700',
  } as any,
};

export const borderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  full: 999,
} as const;

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
} as const;

export default {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
};
