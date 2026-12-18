/**
 * Sparquill color palette: the single source of truth.
 * Do not hardcode these hex values in components; use tokens / CSS vars.
 */

export const palette = {
  primary: '#0F7A5F',
  primaryHover: '#0B6650',
  primaryActive: '#08523F',
  primarySoft: 'rgba(15, 122, 95, 0.10)',

  secondary: '#52615A',
  secondaryHover: '#3F4C46',
  secondarySoft: 'rgba(82, 97, 90, 0.10)',

  accent: '#1F6F8B',
  accentHover: '#185A72',
  accentSoft: 'rgba(31, 111, 139, 0.12)',

  success: '#2E8540',
  successSoft: 'rgba(46, 133, 64, 0.12)',

  warning: '#B7791F',
  warningSoft: 'rgba(183, 121, 31, 0.12)',

  danger: '#C8372D',
  dangerSoft: 'rgba(200, 55, 45, 0.12)',

  background: '#F7F6F2',
  backgroundDark: '#16191D',

  surface: '#FFFFFF',
  surfaceDark: '#1F2328',
  surfaceElevatedLight: 'rgba(255, 255, 255, 0.78)',
  surfaceElevatedDark: 'rgba(31, 35, 40, 0.82)',

  border: '#E3E1DB',
  borderDark: '#353b43',
  borderSubtle: '#F0EEEA',
  borderSubtleDark: '#1F2328',

  textPrimary: '#16191D',
  textSecondary: '#5F6368',
  textPrimaryDark: '#F7F6F2',
  textSecondaryDark: '#A0A7AF',
  textInverse: '#FFFFFF',

  glassBorderLight: 'rgba(255, 255, 255, 0.55)',
  glassBorderDark: 'rgba(255, 255, 255, 0.08)',

  focusRing: 'rgba(15, 122, 95, 0.45)',
  focusRingDark: 'rgba(79, 209, 171, 0.45)',

  heroGlow: 'transparent',
  heroGlowDark: 'transparent',
} as const;

export type PaletteKey = keyof typeof palette;
