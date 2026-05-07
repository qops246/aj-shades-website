/**
 * Color constants matching Tailwind config
 */
export const COLORS = {
  navy: '#1e3a5f',
  navyLight: '#4a6fa5',
  navyDark: '#152a47',
  red: '#d63031',
  redLight: '#ef4444',
  redDark: '#b91c1c',
  charcoal: '#2d3436',
  emerald: '#16a34a',
  white: '#ffffff',
  offWhite: '#fafafa',
  gray: '#6c757d',
} as const;

/**
 * Typography constants
 */
export const TYPOGRAPHY = {
  fontFamily: {
    serif: "'Merriweather', Georgia, serif",
    sans: "'Inter', 'Poppins', system-ui, sans-serif",
  },
} as const;

/**
 * Animation timings (in milliseconds)
 */
export const ANIMATION = {
  fast: 150,
  base: 200,
  moderate: 300,
  slow: 400,
  slower: 600,
} as const;

/**
 * Responsive breakpoints
 */
export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/**
 * Z-index scale for layering
 */
export const Z_INDEX = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

/**
 * Container max-widths
 */
export const CONTAINER = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1400px',
} as const;

/**
 * Spacing scale based on 8px base unit
 */
export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
  '6xl': '56px',
  '7xl': '64px',
} as const;
