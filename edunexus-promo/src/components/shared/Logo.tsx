import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { springPresets, colors, gradients, typography } from "../../utils/design-tokens";
import { glowPulse } from "../../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

interface LogoProps {
  size?: "small" | "medium" | "large";
  delay?: number;
  showText?: boolean;
  animated?: boolean;
}

const sizes = {
  small: { icon: 60, text: 48, gap: 15 },
  medium: { icon: 100, text: 80, gap: 25 },
  large: { icon: 140, text: 100, gap: 30 },
};

export const Logo: React.FC<LogoProps> = ({
  size = "medium",
  delay = 0,
  showText = true,
  animated = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { icon: iconSize, text: textSize, gap } = sizes[size];

  // Entrance animation
  const scale = animated
    ? spring({
        frame: frame - delay,
        fps,
        config: springPresets.bouncy,
      })
    : 1;

  const opacity = animated
    ? interpolate(frame, [delay, delay + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  // Glow effect
  const glowIntensity = animated ? glowPulse(frame, 0.1, 30, 60, delay) : 40;

  // Icon letter animation (subtle bounce)
  const letterScale = animated
    ? spring({
        frame: frame - delay - 5,
        fps,
        config: { damping: 8, stiffness: 200 },
      })
    : 1;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap,
        transform: `scale(${Math.max(0, scale)})`,
        opacity,
        fontFamily,
      }}
    >
      {/* Logo Icon */}
      <div
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: iconSize * 0.2,
          background: gradients.primary,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: `0 0 ${glowIntensity}px ${colors.primary.purple}80, 0 ${iconSize * 0.15}px ${iconSize * 0.35}px rgba(0, 0, 0, 0.3)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Inner highlight */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)",
            borderRadius: `${iconSize * 0.2}px ${iconSize * 0.2}px 0 0`,
          }}
        />
        <span
          style={{
            fontSize: iconSize * 0.6,
            fontWeight: 800,
            color: colors.neutral.white,
            transform: `scale(${Math.max(0, letterScale)})`,
            textShadow: "0 2px 4px rgba(0,0,0,0.2)",
          }}
        >
          E
        </span>
      </div>

      {/* Logo Text */}
      {showText && (
        <h1
          style={{
            fontSize: textSize,
            fontWeight: 800,
            color: colors.neutral.white,
            margin: 0,
            letterSpacing: typography.letterSpacing.tight,
          }}
        >
          Edu
          <span
            style={{
              background: "linear-gradient(90deg, #8b5cf6, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Nexus
          </span>
        </h1>
      )}
    </div>
  );
};
