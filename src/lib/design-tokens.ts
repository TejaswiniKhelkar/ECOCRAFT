/**
 * Canonical ECOCRAFT design token definitions mirroring `src/app/globals.css`.
 */
export const designTokens = {
  colors: {
    brand: {
      oliveGreen: "#596b3f",
      deepOlive: "#3f512e",
      warmWhite: "#faf9f5",
      sageGreen: "#d7dfc0",
      softPeach: "#f2c6a8",
      champagneGold: "#c5a15b",
      charcoal: "#292b25",
    },
    surface: {
      canvas: "#faf9f5",
      base: "#ffffff",
      muted: "#f2f0e8",
      subtle: "#e7e4d8",
    },
    ink: {
      primary: "#292b25",
      muted: "#56594f",
      subtle: "#6e7166",
    },
    border: {
      default: "#e1ded2",
      strong: "#c5c0b0",
      focus: "#596b3f",
    },
    semantic: {
      success: "#3f512e",
      successSoft: "#e8edd9",
      warning: "#8f7036",
      warningSoft: "#f6eedb",
      danger: "#944038",
      dangerSoft: "#f8ebe9",
    },
  },
  typography: {
    sans: "var(--font-sans)",
    serif: "var(--font-serif)",
    mono: "var(--font-mono)",
  },
  spacing: {
    sectionSm: "3.5rem",
    section: "5.5rem",
    sectionLg: "8rem",
    card: "1.5rem",
    cardLg: "2rem",
  },
  radii: {
    xs: "0.375rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    pill: "9999px",
  },
  shadows: {
    xs: "var(--shadow-xs)",
    soft: "var(--shadow-soft)",
    elevated: "var(--shadow-elevated)",
    focus: "var(--shadow-focus)",
  },
} as const;
