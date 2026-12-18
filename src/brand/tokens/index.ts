export { palette } from './colors';
export { radius, spacing } from './spacing';
export {
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
  letterSpacings,
} from './typography';
export { motion, shadows, zIndex } from './shadows';
export {
  componentTokens,
  buttonTokens,
  formTokens,
  tableTokens,
  modalTokens,
  cardTokens,
  notificationTokens,
  skeletonTokens,
  glassTokens,
} from './components';

import { palette } from './colors';
import { radius, spacing } from './spacing';
import { fontFamilies, fontSizes, fontWeights, lineHeights } from './typography';
import { motion, shadows, zIndex } from './shadows';
import { componentTokens } from './components';

export const designTokens = {
  palette,
  spacing,
  radius,
  fontFamilies,
  fontSizes,
  fontWeights,
  lineHeights,
  shadows,
  motion,
  zIndex,
  components: componentTokens,
} as const;

type CssVarMap = Record<string, string>;

const lightCore: CssVarMap = {
  '--nl-bg': palette.background,
  '--nl-surface': palette.surface,
  '--nl-surface-elevated': palette.surfaceElevatedLight,
  '--nl-ink': palette.textPrimary,
  '--nl-muted': palette.textSecondary,
  '--nl-border': palette.border,
  '--nl-primary': palette.primary,
  '--nl-primary-hover': palette.primaryHover,
  '--nl-primary-soft': palette.primarySoft,
  '--nl-secondary': palette.secondary,
  '--nl-accent': palette.accent,
  '--nl-success': palette.success,
  '--nl-warning': palette.warning,
  '--nl-danger': palette.danger,
  '--nl-hero-glow': palette.heroGlow,
  '--nl-glass-border': palette.glassBorderLight,
  '--nl-shadow': shadows.md,
  '--nl-shadow-md': shadows.md,
  '--nl-shadow-lg': shadows.lg,
  '--nl-error-soft': palette.dangerSoft,
  '--nl-success-soft': palette.successSoft,
  '--nl-danger-soft': palette.dangerSoft,
  '--nl-heading-font': fontFamilies.heading,
  '--nl-body-font': fontFamilies.body,
  '--nl-mono-font': fontFamilies.mono,
  '--nl-display-font': fontFamilies.heading,
  '--nl-radius-sm': radius.sm,
  '--nl-radius-md': radius.md,
  '--nl-radius-lg': radius.lg,
  '--nl-selection-bg': 'rgba(15, 122, 95, 0.16)',
  '--nl-selection-fg': palette.textPrimary,
  '--nl-focus-ring': palette.focusRing,
};

const darkCore: CssVarMap = {
  '--nl-bg': palette.backgroundDark,
  '--nl-surface': palette.surfaceDark,
  '--nl-surface-elevated': palette.surfaceElevatedDark,
  '--nl-ink': palette.textPrimaryDark,
  '--nl-muted': palette.textSecondaryDark,
  '--nl-border': palette.borderDark,
  '--nl-primary': '#4FD1AB',
  '--nl-primary-hover': '#7BE0C2',
  '--nl-primary-soft': 'rgba(79, 209, 171, 0.14)',
  '--nl-secondary': '#A9B8B0',
  '--nl-accent': '#7CC0D8',
  '--nl-success': '#6CC47C',
  '--nl-warning': '#E3B04B',
  '--nl-danger': '#EE8277',
  '--nl-hero-glow': palette.heroGlowDark,
  '--nl-glass-border': palette.glassBorderDark,
  '--nl-shadow': shadows.dark.md,
  '--nl-shadow-md': shadows.dark.md,
  '--nl-shadow-lg': shadows.dark.lg,
  '--nl-error-soft': 'rgba(238, 130, 119, 0.14)',
  '--nl-success-soft': 'rgba(108, 196, 124, 0.14)',
  '--nl-danger-soft': 'rgba(238, 130, 119, 0.14)',
  '--nl-heading-font': fontFamilies.heading,
  '--nl-body-font': fontFamilies.body,
  '--nl-mono-font': fontFamilies.mono,
  '--nl-display-font': fontFamilies.heading,
  '--nl-radius-sm': radius.sm,
  '--nl-radius-md': radius.md,
  '--nl-radius-lg': radius.lg,
  '--nl-selection-bg': 'rgba(79, 209, 171, 0.22)',
  '--nl-selection-fg': palette.textPrimaryDark,
  '--nl-focus-ring': palette.focusRingDark,
};

/** Mirror `--nl-*` into `--nh-*` / `--nc-*` for product SCSS modules */
function withProductAliases(vars: CssVarMap): CssVarMap {
  const aliased: CssVarMap = { ...vars };
  for (const [key, value] of Object.entries(vars)) {
    if (key.startsWith('--nl-')) {
      const suffix = key.slice(4);
      aliased[`--nh-${suffix}`] = value;
      aliased[`--nc-${suffix}`] = value;
    }
  }
  return aliased;
}

/**
 * CSS custom properties applied to :root / [data-theme].
 * `--nl-*` is canonical across Sparquill products.
 */
export const cssVariables = {
  light: withProductAliases(lightCore),
  dark: withProductAliases(darkCore),
} as const;

export type ThemeMode = keyof typeof cssVariables;
