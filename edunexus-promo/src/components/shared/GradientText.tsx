import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { gradients } from "../../utils/design-tokens";

interface GradientTextProps {
  children: React.ReactNode;
  gradient?: string;
  animate?: boolean;
  style?: React.CSSProperties;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  gradient = gradients.primary,
  animate = false,
  style = {},
}) => {
  const frame = useCurrentFrame();

  // Animated gradient position
  const gradientPosition = animate
    ? interpolate(frame, [0, 120], [0, 100], {
        extrapolateRight: "extend",
      }) % 200
    : 0;

  const animatedGradient = animate
    ? `linear-gradient(90deg, #8b5cf6 ${gradientPosition}%, #ec4899 ${gradientPosition + 50}%, #f97316 ${gradientPosition + 100}%)`
    : gradient;

  return (
    <span
      style={{
        background: animatedGradient,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        backgroundSize: animate ? "200% 100%" : "100% 100%",
        ...style,
      }}
    >
      {children}
    </span>
  );
};
