import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { springPresets, shadows, borderRadius as br } from "../../utils/design-tokens";
import { float } from "../../utils/animations";

interface GlassCardProps {
  children: React.ReactNode;
  width?: number | string;
  padding?: number;
  borderColor?: string;
  delay?: number;
  floating?: boolean;
  floatAmplitude?: number;
  style?: React.CSSProperties;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  width = 400,
  padding = 32,
  borderColor = "rgba(139, 92, 246, 0.3)",
  delay = 0,
  floating = false,
  floatAmplitude = 5,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animation
  const scale = spring({
    frame: frame - delay,
    fps,
    config: springPresets.smooth,
  });

  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating effect
  const floatY = floating ? float(frame, 0.06, floatAmplitude, delay * 10) : 0;

  // Subtle border shimmer
  const shimmerOpacity = interpolate(
    Math.sin((frame + delay) * 0.08),
    [-1, 1],
    [0.3, 0.6]
  );

  return (
    <div
      style={{
        width,
        padding,
        borderRadius: br.large,
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid`,
        borderColor: borderColor.replace(/[\d.]+\)$/, `${shimmerOpacity})`),
        boxShadow: shadows.card,
        transform: `scale(${Math.max(0, scale)}) translateY(${floatY}px)`,
        opacity,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
