/**
 * Modern Glassy Theme for BankApp
 *
 * This file contains all design tokens for consistent styling across the app.
 * Uses a glassmorphism design with purple gradients and blur effects.
 */

/**
 * Color palette for the application
 *
 * Professional theme with dark purple/navy tones and soft accents
 * Based on a sophisticated banking aesthetic
 */
export const colors = {
  // Gradient backgrounds - used for full-screen backgrounds
  gradientStart: '#907CE8', // Primary purple
  gradientEnd: '#77638C',   // Deeper purple

  // Card gradient colors
  cardGradientStart: '#E8EBFB', // Soft lavender
  cardGradientEnd: '#F7FAFD',   // Very light blue-white

  // Primary brand colors
  primary: '#907CE8',       // Main brand purple/lavender
  primaryVariant: '#9998D8', // Soft purple variant
  primaryLight: '#C7CBF1',  // Light purple for hover states
  primaryDark: '#77638C',   // Dark purple for active states

  // Secondary and accent colors
  secondary: '#9998D8',     // Soft purple for secondary elements
  accent: '#E8EBFB',        // Very light purple accent
  accent2: '#F0F4FC',       // Ultra light blue-white accent

  // Background colors
  background: '#FFFFFF',    // Pure white main background
  surface: '#F7FAFD',       // Very light blue-white surface
  elevated: '#FFFFFF',      // Elevated elements (white)
  surfaceDark: '#F0F4FC',   // Darker surface variant

  // Text colors
  onBackground: '#080912',  // Text on background (near black)
  onSurface: '#30313F',     // Text on surface (dark gray)
  textPrimary: '#080912',   // Primary text (alias)
  textSecondary: '#30313F', // Secondary text (alias)
  muted: '#9998D8',         // Muted/disabled text (soft purple)

  // Border/outline colors
  outline: '#E2E5F8',       // Border and divider color (very light purple)
  outlineVariant: '#EEEBFA', // Alternative outline color

  // Status colors
  success: '#4CAF50',       // Green for deposits/success
  successLight: '#66BB6A',  // Lighter green for highlights
  error: '#E53935',         // Red for withdrawals/errors
  errorLight: '#EF5350',    // Lighter red for highlights
  warning: '#FFA726',       // Orange for warnings

  // Legacy naming for backward compatibility
  danger: '#E53935',        // Alias for error
  dangerLight: '#EF5350',   // Alias for errorLight

  // Neutral colors
  white: '#FFFFFF',
  black: '#000102',

  // Extended color palette from design system
  palette: {
    purple900: '#080912',   // Darkest
    purple800: '#30313F',   // Very dark gray
    purple700: '#77638C',   // Deep purple
    purple600: '#907CE8',   // Primary purple
    purple500: '#9998D8',   // Soft purple
    purple400: '#C5C1E6',   // Light purple
    purple300: '#C7CBF1',   // Lighter purple
    purple200: '#E2E5F8',   // Very light purple
    purple100: '#E8EBFB',   // Ultra light purple
    purple50: '#F0F4FC',    // Near white purple

    gray900: '#080912',     // Near black
    gray800: '#30313F',     // Dark gray
    gray100: '#F4F6FA',     // Very light gray
    gray50: '#FBFBFC',      // Near white gray
  },

  // Gray scale for text and backgrounds
  gray: {
    50: '#FBFBFC',   // Near white
    100: '#F4F6FA',  // Very light
    200: '#E2E5F8',  // Light purple tint
    300: '#C7CBF1',  // Light purple
    400: '#9998D8',  // Soft purple
    500: '#77638C',  // Medium purple
    600: '#30313F',  // Dark gray
    700: '#30313F',  // Dark gray
    800: '#080912',  // Near black
    900: '#000102',  // Darkest
  },

  // Glassmorphism effect colors (with transparency based on new palette)
  glassLight: 'rgba(255, 255, 255, 0.4)',     // Light glass background
  glassDark: 'rgba(144, 124, 232, 0.08)',     // Purple tinted glass
  glassBorder: 'rgba(255, 255, 255, 0.4)',    // Glass border/outline
  glassAccent: 'rgba(232, 235, 251, 0.3)',    // Light purple tinted glass
};

/**
 * Shadow presets for depth and elevation
 *
 * Each preset includes both iOS (shadow*) and Android (elevation) properties
 */
export const shadows = {
  // Small shadow - for subtle elevation
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  // Medium shadow - for cards and panels
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  // Large shadow - for modals and important elements
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  // Colored shadow - for special emphasis (matches brand color)
  colored: {
    shadowColor: '#907CE8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
};

/**
 * Spacing scale for consistent margins and padding
 *
 * Use these values instead of hardcoded numbers for better consistency
 */
export const spacing = {
  xs: 4,    // Extra small - 4px
  sm: 8,    // Small - 8px
  md: 12,   // Medium - 12px
  lg: 16,   // Large - 16px
  xl: 24,   // Extra large - 24px
  xxl: 32,  // Extra extra large - 32px
};

/**
 * Border radius scale for rounded corners
 *
 * Use these values for consistent corner rounding across components
 */
export const borderRadius = {
  sm: 8,     // Small radius
  md: 12,    // Medium radius - default for most cards
  lg: 16,    // Large radius
  xl: 20,    // Extra large radius
  full: 9999, // Fully rounded (for circles)
};

/**
 * Typography scale for text styles
 *
 * Predefined text styles for headings and body text
 */
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const, // Bold
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const, // Bold
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const, // Semi-bold
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const, // Regular
  },
  small: {
    fontSize: 14,
    fontWeight: '400' as const, // Regular
  },
};
