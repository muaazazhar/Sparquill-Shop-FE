export const shadows = {
  none: 'none',
  xs: '0 1px 2px rgba(22, 25, 29, 0.04)',
  sm: '0 1px 2px rgba(22, 25, 29, 0.04), 0 4px 12px rgba(22, 25, 29, 0.04)',
  md: '0 2px 8px rgba(22, 25, 29, 0.06), 0 12px 28px rgba(22, 25, 29, 0.06)',
  lg: '0 8px 24px rgba(22, 25, 29, 0.08), 0 24px 48px rgba(22, 25, 29, 0.08)',
  xl: '0 16px 40px rgba(22, 25, 29, 0.10), 0 32px 64px rgba(22, 25, 29, 0.10)',
  focus: '0 0 0 3px rgba(15, 122, 95, 0.35)',
  primary: 'none',
  dark: {
    xs: '0 1px 2px rgba(0, 0, 0, 0.35)',
    sm: '0 1px 2px rgba(0, 0, 0, 0.35), 0 8px 20px rgba(0, 0, 0, 0.28)',
    md: '0 4px 16px rgba(0, 0, 0, 0.35), 0 16px 36px rgba(0, 0, 0, 0.35)',
    lg: '0 12px 32px rgba(0, 0, 0, 0.4), 0 28px 56px rgba(0, 0, 0, 0.4)',
    focus: '0 0 0 3px rgba(79, 209, 171, 0.4)',
    primary: 'none',
  },
} as const;

export const motion = {
  duration: {
    instant: 80,
    fast: 150,
    normal: 220,
    slow: 320,
    slower: 450,
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    entrance: 'cubic-bezier(0.22, 1, 0.36, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
    spring: 'cubic-bezier(0.34, 1.2, 0.64, 1)',
  },
} as const;

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  overlay: 1200,
  modal: 1300,
  popover: 1400,
  toast: 1500,
  assistant: 1600,
} as const;
