export const designTokens = {
  colors: {
    brand: {
      primary: 'oklch(0.488 0.243 264.376)',
      secondary: 'oklch(0.696 0.17 162.48)',
      accent: 'oklch(0.769 0.188 70.08)',
    },
  },
  spacing: {
    section: {
      sm: '4rem',
      md: '6rem',
      lg: '8rem',
    },
    container: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
  },
  animation: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
  },
} as const;
