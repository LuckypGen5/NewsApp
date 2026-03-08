// dark theme colors
// tried to make it feel like a real social app, not too generic

export const colors = {
  bg: '#0E0E10',
  surface: '#1A1A1F',
  surfaceElevated: '#242428',
  border: '#2C2C32',
  borderLight: '#3A3A42',

  primary: '#6C63FF',
  primaryDark: '#5A52E0',
  primaryMuted: '#6C63FF22',

  accent: '#FF6B6B',
  accentMuted: '#FF6B6B22',

  text: '#F0F0F5',
  textSecondary: '#9999AA',
  textMuted: '#55556A',

  success: '#4ECDC4',
  successMuted: '#4ECDC422',

  warning: '#FFD93D',

  // tag colors
  tag1: '#6C63FF',
  tag2: '#FF6B6B',
  tag3: '#4ECDC4',
  tag4: '#FFD93D',
  tag5: '#A78BFA',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 6,
  md: 12,
  lg: 18,
  full: 999,
};

export const font = {
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
};

// helper to get a consistent avatar bg based on user id
export const avatarColors = [
  '#6C63FF', '#FF6B6B', '#4ECDC4', '#FFD93D',
  '#A78BFA', '#F472B6', '#34D399', '#60A5FA',
];

export const getAvatarColor = (id: number) =>
  avatarColors[id % avatarColors.length];
