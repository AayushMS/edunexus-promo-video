// Design tokens for consistent, production-ready styling
export const colors = {
  // Primary palette
  primary: {
    purple: "#8b5cf6",
    purpleDark: "#7c3aed",
    pink: "#ec4899",
    pinkDark: "#db2777",
    blue: "#3b82f6",
    cyan: "#06b6d4",
  },
  // Accent colors
  accent: {
    orange: "#f97316",
    yellow: "#eab308",
    green: "#10b981",
    teal: "#14b8a6",
    red: "#ef4444",
  },
  // Neutral palette
  neutral: {
    black: "#000000",
    dark900: "#0a0a0a",
    dark800: "#0f0f23",
    dark700: "#1a1a2e",
    dark600: "#1a1a3e",
    white: "#ffffff",
    gray100: "rgba(255, 255, 255, 0.9)",
    gray200: "rgba(255, 255, 255, 0.8)",
    gray300: "rgba(255, 255, 255, 0.7)",
    gray400: "rgba(255, 255, 255, 0.6)",
    gray500: "rgba(255, 255, 255, 0.5)",
    gray600: "rgba(255, 255, 255, 0.4)",
    gray700: "rgba(255, 255, 255, 0.3)",
    gray800: "rgba(255, 255, 255, 0.1)",
    gray900: "rgba(255, 255, 255, 0.05)",
  },
} as const;

// Gradient presets
export const gradients = {
  primary: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
  primaryHorizontal: "linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)",
  warm: "linear-gradient(135deg, #f97316 0%, #ec4899 100%)",
  cool: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
  success: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
  dark: "linear-gradient(135deg, #0a0a0a 0%, #1a1a3e 100%)",
  darkRadial: "radial-gradient(ellipse at center, #1a1a3e 0%, #0a0a0a 100%)",
  hero: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)",
} as const;

// Typography scale
export const typography = {
  sizes: {
    hero: 120,
    display: 90,
    h1: 72,
    h2: 56,
    h3: 42,
    h4: 32,
    body: 24,
    bodyLarge: 28,
    small: 20,
    caption: 16,
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  letterSpacing: {
    tight: "-3px",
    normal: "-1px",
    wide: "1px",
    extraWide: "2px",
  },
} as const;

// Spring animation presets
export const springPresets = {
  // Snappy entrance - for UI elements
  snappy: { damping: 20, stiffness: 300 },
  // Bouncy - for playful elements
  bouncy: { damping: 12, stiffness: 180 },
  // Smooth - for elegant transitions
  smooth: { damping: 25, stiffness: 120 },
  // Gentle - for subtle animations
  gentle: { damping: 30, stiffness: 80 },
  // Heavy - for dramatic reveals
  heavy: { damping: 40, stiffness: 150 },
  // Quick - for fast responses
  quick: { damping: 15, stiffness: 200 },
  // Wobbly - for attention-grabbing
  wobbly: { damping: 8, stiffness: 150 },
} as const;

// Timing constants (in frames at 30fps)
export const timing = {
  instant: 5,
  fast: 10,
  normal: 15,
  slow: 25,
  verySlow: 40,
} as const;

// Shadow presets
export const shadows = {
  glow: (color: string, intensity: number = 30) =>
    `0 0 ${intensity}px ${color}80, 0 0 ${intensity * 2}px ${color}40`,
  soft: "0 20px 40px rgba(0, 0, 0, 0.3)",
  elevated: "0 25px 50px rgba(0, 0, 0, 0.4), 0 10px 20px rgba(0, 0, 0, 0.2)",
  inset: "inset 0 1px 0 rgba(255, 255, 255, 0.1)",
  card: "0 20px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
} as const;

// Blur presets
export const blur = {
  subtle: "blur(4px)",
  medium: "blur(10px)",
  heavy: "blur(20px)",
  extreme: "blur(60px)",
  background: "blur(80px)",
} as const;

// Border radius presets
export const borderRadius = {
  small: 8,
  medium: 16,
  large: 24,
  xlarge: 32,
  pill: 50,
  circle: "50%",
} as const;

// Z-index layers
export const zIndex = {
  background: 0,
  particles: 1,
  content: 10,
  overlay: 20,
  modal: 30,
} as const;
