import React from "react";
import { AbsoluteFill } from "remotion";

interface VignetteProps {
  intensity?: number;
  color?: string;
}

export const Vignette: React.FC<VignetteProps> = ({
  intensity = 0.5,
  color = "0, 0, 0",
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, transparent 40%, rgba(${color}, ${intensity}) 100%)`,
        pointerEvents: "none",
      }}
    />
  );
};
