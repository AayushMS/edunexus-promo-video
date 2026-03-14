import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

interface NoiseOverlayProps {
  opacity?: number;
  animated?: boolean;
}

export const NoiseOverlay: React.FC<NoiseOverlayProps> = ({
  opacity = 0.03,
  animated = true,
}) => {
  const frame = useCurrentFrame();

  // Subtle opacity variation for animated noise
  const animatedOpacity = animated
    ? interpolate(Math.sin(frame * 0.3), [-1, 1], [opacity * 0.8, opacity * 1.2])
    : opacity;

  return (
    <AbsoluteFill
      style={{
        opacity: animatedOpacity,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <svg width="100%" height="100%">
        <defs>
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </AbsoluteFill>
  );
};
