import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { colors, springPresets, shadows } from "../../utils/design-tokens";
import { pulse, float } from "../../utils/animations";

interface AnimatedIconProps {
  icon: string;
  size?: number;
  gradient?: string;
  accentColor?: string;
  delay?: number;
  floating?: boolean;
  pulsing?: boolean;
  glowing?: boolean;
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  icon,
  size = 120,
  gradient = "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
  accentColor = colors.primary.purple,
  delay = 0,
  floating = false,
  pulsing = false,
  glowing = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const scale = spring({
    frame: frame - delay,
    fps,
    config: springPresets.bouncy,
  });

  // Floating effect
  const floatY = floating ? float(frame, 0.06, 6, delay * 10) : 0;

  // Pulse effect
  const pulseScale = pulsing ? pulse(frame, 0.1, 0.97, 1.03, delay * 5) : 1;

  // Glow intensity
  const glowIntensity = glowing
    ? interpolate(Math.sin((frame + delay) * 0.12), [-1, 1], [25, 50])
    : 0;

  // Icon rotation (subtle)
  const rotation = interpolate(Math.sin(frame * 0.03), [-1, 1], [-2, 2]);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: gradient,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${Math.max(0, scale) * pulseScale}) translateY(${floatY}px) rotate(${rotation}deg)`,
        boxShadow: glowing
          ? `0 0 ${glowIntensity}px ${accentColor}80, 0 ${size * 0.1}px ${size * 0.25}px rgba(0, 0, 0, 0.3)`
          : shadows.soft,
        transition: "box-shadow 0.1s ease",
      }}
    >
      <span
        style={{
          fontSize: size * 0.55,
          lineHeight: 1,
        }}
      >
        {icon}
      </span>
    </div>
  );
};
