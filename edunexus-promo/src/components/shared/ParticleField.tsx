import React from "react";
import { useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { createParticles, particlePosition } from "../../utils/animations";

interface ParticleFieldProps {
  count?: number;
  colors?: string[];
  direction?: "up" | "down";
  minOpacity?: number;
  maxOpacity?: number;
  blur?: number;
  width?: number;
  height?: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  count = 40,
  colors = ["#8b5cf6", "#ec4899", "#3b82f6"],
  direction = "up",
  minOpacity = 0.2,
  maxOpacity = 0.5,
  blur = 1,
  width = 1920,
  height = 1080,
}) => {
  const frame = useCurrentFrame();

  const particles = React.useMemo(
    () =>
      createParticles(count, width, height, {
        colors,
        minSize: 3,
        maxSize: 10,
      }),
    [count, width, height, colors]
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((particle) => {
        const entranceOpacity = interpolate(
          frame,
          [particle.delay, particle.delay + 30],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const { y, drift } = particlePosition(particle, frame, height, direction);

        // Twinkling effect
        const twinkle = interpolate(
          Math.sin((frame + particle.phase) * 0.15),
          [-1, 1],
          [minOpacity, maxOpacity]
        );

        return (
          <div
            key={particle.id}
            style={{
              position: "absolute",
              left: particle.x + drift,
              top: y,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: particle.color,
              opacity: entranceOpacity * twinkle,
              filter: `blur(${blur}px)`,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
