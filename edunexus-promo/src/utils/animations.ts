import { interpolate, spring, Easing } from "remotion";
import { springPresets } from "./design-tokens";

// Easing presets for smoother animations
export const easings = {
  easeOutExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInOutCubic: (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutBack: (t: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
  easeOutElastic: (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0
      ? 0
      : t === 1
        ? 1
        : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
};

// Fade in with optional direction
export const fadeIn = (
  frame: number,
  startFrame: number,
  duration: number = 15,
  direction: "up" | "down" | "left" | "right" | "none" = "none",
  distance: number = 30
) => {
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const eased = easings.easeOutExpo(progress);

  let transform = "";
  switch (direction) {
    case "up":
      transform = `translateY(${(1 - eased) * distance}px)`;
      break;
    case "down":
      transform = `translateY(${(1 - eased) * -distance}px)`;
      break;
    case "left":
      transform = `translateX(${(1 - eased) * distance}px)`;
      break;
    case "right":
      transform = `translateX(${(1 - eased) * -distance}px)`;
      break;
    default:
      transform = "";
  }

  return { opacity, transform };
};

// Scale entrance animation
export const scaleIn = (
  frame: number,
  fps: number,
  startFrame: number = 0,
  preset: keyof typeof springPresets = "smooth"
) => {
  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: springPresets[preset],
  });

  return Math.max(0, scale);
};

// Staggered animation helper
export const stagger = (
  index: number,
  baseDelay: number,
  staggerAmount: number = 8
) => {
  return baseDelay + index * staggerAmount;
};

// Pulse animation (sinusoidal)
export const pulse = (
  frame: number,
  speed: number = 0.1,
  min: number = 0.95,
  max: number = 1.05,
  offset: number = 0
) => {
  return interpolate(
    Math.sin((frame + offset) * speed),
    [-1, 1],
    [min, max]
  );
};

// Glow intensity animation
export const glowPulse = (
  frame: number,
  speed: number = 0.12,
  min: number = 20,
  max: number = 50,
  offset: number = 0
) => {
  return interpolate(
    Math.sin((frame + offset) * speed),
    [-1, 1],
    [min, max]
  );
};

// Float animation (gentle up/down movement)
export const float = (
  frame: number,
  speed: number = 0.08,
  amplitude: number = 8,
  offset: number = 0
) => {
  return Math.sin((frame + offset) * speed) * amplitude;
};

// Typewriter effect
export const typewriter = (
  text: string,
  frame: number,
  startFrame: number,
  charsPerFrame: number = 0.5
) => {
  const elapsed = Math.max(0, frame - startFrame);
  const charCount = Math.floor(elapsed * charsPerFrame);
  return text.slice(0, charCount);
};

// Camera zoom effect
export const cameraZoom = (
  frame: number,
  startFrame: number,
  endFrame: number,
  startScale: number = 1.1,
  endScale: number = 1
) => {
  return interpolate(
    frame,
    [startFrame, endFrame],
    [startScale, endScale],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
};

// Shake animation
export const shake = (
  frame: number,
  startFrame: number,
  duration: number = 20,
  intensity: number = 5
) => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (progress <= 0) return 0;

  return Math.sin(frame * 2.5) * intensity * progress;
};

// Particle system helper
export const createParticles = (
  count: number,
  width: number,
  height: number,
  options?: {
    minSize?: number;
    maxSize?: number;
    colors?: string[];
  }
) => {
  const { minSize = 2, maxSize = 8, colors = ["#8b5cf6", "#ec4899", "#3b82f6"] } = options || {};

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (i * 137.5) % width,
    y: (i * 73.1) % height,
    size: minSize + ((i * 17) % (maxSize - minSize)),
    speed: 0.3 + (i % 5) * 0.2,
    color: colors[i % colors.length],
    delay: i * 2,
    phase: (i * 47) % 100,
  }));
};

// Animated particle position
export const particlePosition = (
  particle: { y: number; speed: number; phase: number },
  frame: number,
  height: number,
  direction: "up" | "down" = "up"
) => {
  const movement = frame * particle.speed;
  const baseY = direction === "up"
    ? particle.y - movement
    : particle.y + movement;

  let y = baseY % height;
  if (y < 0) y += height;
  if (y > height) y -= height;

  // Add subtle horizontal drift
  const drift = Math.sin((frame + particle.phase) * 0.02) * 20;

  return { y, drift };
};

// Progress indicator
export const progressBar = (
  frame: number,
  totalFrames: number,
  startFrame: number = 0
) => {
  return interpolate(
    frame,
    [startFrame, totalFrames],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
};

// Counter animation
export const animatedCounter = (
  frame: number,
  fps: number,
  startFrame: number,
  targetValue: number,
  duration: number = 45
) => {
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 25, stiffness: 80 },
  });

  return Math.floor(targetValue * Math.min(1, Math.max(0, progress)));
};

// Reveal mask animation
export const revealMask = (
  frame: number,
  startFrame: number,
  duration: number = 30,
  direction: "left" | "right" | "center" = "center"
) => {
  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  switch (direction) {
    case "left":
      return `inset(0 ${100 - progress}% 0 0)`;
    case "right":
      return `inset(0 0 0 ${100 - progress}%)`;
    case "center":
    default:
      const half = (100 - progress) / 2;
      return `inset(0 ${half}% 0 ${half}%)`;
  }
};
