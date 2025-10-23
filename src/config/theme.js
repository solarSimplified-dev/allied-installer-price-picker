/**
 * Theme configuration for consistent styling across the application
 *
 * Centralizes all color values and styling constants to ensure
 * consistent visual design and make theme updates easier.
 */

import { DEFAULT_CONFIG } from './defaults';

export const colors = DEFAULT_CONFIG.theme;

/**
 * Common component styles
 */
export const componentStyles = {
  card: {
    backgroundColor: colors.background,
    borderColor: colors.border,
  },

  heading: {
    color: colors.textPrimary,
  },

  text: {
    color: colors.textSecondary,
  },

  mutedText: {
    color: colors.textMuted,
  },

  button: {
    backgroundColor: colors.cta,
    color: '#FFFFFF',
  },

  tabBackground: {
    backgroundColor: colors.tabBackground,
  },
};

/**
 * Slider theme variables
 */
export const sliderTheme = {
  '--slider-track': colors.border,
  '--slider-range': colors.success,
  '--slider-thumb': colors.accent,
};

/**
 * Chart colors for consistent data visualization
 */
export const chartColors = {
  primary: colors.success,
  secondary: colors.accent,
  tertiary: colors.cta,
  revenue: '#228B22',
  costs: '#CC785C',
  profit: '#D4A27F',
};
