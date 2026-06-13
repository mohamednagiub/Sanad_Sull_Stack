import { Platform } from 'react-native';

export const C = {
  primary: '#0ea5e9',
  secondary: '#f97316',
  slate50: '#f8fafc',
  slate100: '#f1f5f9',
  slate200: '#e2e8f0',
  slate300: '#cbd5e1',
  slate400: '#94a3b8',
  slate600: '#475569',
  slate800: '#1e293b',
  slate900: '#0f172a',
  white: '#ffffff',
  green: '#22c55e',
  red: '#ef4444',
  orange: '#f97316',
  purple: '#8b5cf6',
  yellow: '#eab308',
};

export const theme = {
  colors: C,
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    full: 9999,
  },
  typography: {
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Sans-Serif',
      default: 'normal',
    }),
  },
};
