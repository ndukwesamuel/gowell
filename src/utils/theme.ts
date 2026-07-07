export const colors = {
  // Core
  black:        '#000000',
  white:        '#FFFFFF',

  // Brand
  green:        '#00C853',
  greenDark:    '#00A845',
  amber:        '#FF9500',
  amberDark:    '#E08600',

  // Surfaces
  bg:           '#0D0D0D',
  bgLight:      '#F6F6F6',
  card:         '#1A1A1A',
  cardLight:    '#FFFFFF',
  sheet:        '#111111',

  // Text
  text:         '#FFFFFF',
  textDark:     '#1A1A1A',
  textMuted:    '#9E9E9E',
  textHint:     '#555555',
  textLight:    '#C0C0C0',

  // Status
  success:      '#00C853',
  error:        '#FF3B30',
  warning:      '#FF9500',

  // Borders
  border:       '#222222',
  borderLight:  'rgba(0,0,0,0.08)',
  borderMuted:  'rgba(255,255,255,0.08)',
};

export const gradients = {
  primaryBtn: ['#00C853', '#00A845'] as const,
  providerBtn:['#FF9500', '#E08600'] as const,
  danger:     ['#FF3B30', '#DC2626'] as const,
};

export const font = {
  regular:   'PlusJakartaSans_400Regular',
  medium:    'PlusJakartaSans_500Medium',
  semibold:  'PlusJakartaSans_600SemiBold',
  bold:      'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
};

export const radius = {
  sm:   8,
  md:   12,
  lg:   14,
  xl:   16,
  xxl:  20,
  xxxl: 28,
  full: 9999,
};

// Role-based accent: user flow uses green, provider flow uses amber
export const roleColor = {
  user:     colors.green,
  provider: colors.amber,
};
