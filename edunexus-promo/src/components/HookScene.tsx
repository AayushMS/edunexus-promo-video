import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { NoiseOverlay } from "./shared/NoiseOverlay";
import { Vignette } from "./shared/Vignette";
import { ParticleField } from "./shared/ParticleField";
import { GradientText } from "./shared/GradientText";
import {
  colors,
  gradients,
  typography,
  springPresets,
} from "../utils/design-tokens";
import { fadeIn, cameraZoom, glowPulse, shake } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Cinematic camera zoom (starts slightly zoomed in, slowly zooms out)
  const cameraScale = cameraZoom(frame, 0, durationInFrames, 1.08, 1);

  // Main hook text animation - dramatic entrance
  const hookScale = spring({
    frame,
    fps,
    config: springPresets.heavy,
  });

  const hookOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // "Is Your School" animation
  const line1Y = spring({
    frame,
    fps,
    config: springPresets.smooth,
  });

  // "Still in the Past?" - delayed and more dramatic
  const line2Scale = spring({
    frame: frame - 8,
    fps,
    config: springPresets.bouncy,
  });

  const line2Opacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glowing pulse effect - more dramatic
  const glowIntensity = glowPulse(frame, 0.12, 25, 60);

  // Question mark emphasis (pops at the end)
  const questionMarkScale = spring({
    frame: frame - 20,
    fps,
    config: { damping: 6, stiffness: 200 },
  });

  // Subtext animation with stagger
  const subTextItems = ["Paper forms.", "Outdated apps.", "Frustrated parents."];

  // Background gradient animation
  const gradientShift = interpolate(frame, [0, durationInFrames], [0, 20]);

  // Impact shake when "Past?" appears
  const impactShake = shake(frame, 18, 15, 4);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + gradientShift}deg, ${colors.neutral.dark800} 0%, ${colors.neutral.dark600} 50%, ${colors.neutral.dark800} 100%)`,
        fontFamily,
        overflow: "hidden",
      }}
    >
      {/* Camera zoom container */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale}) translateX(${impactShake}px)`,
          transformOrigin: "center center",
        }}
      >
        {/* Animated particles */}
        <ParticleField
          count={50}
          colors={[colors.primary.purple, colors.primary.pink, colors.primary.blue]}
          direction="up"
          minOpacity={0.15}
          maxOpacity={0.4}
          blur={2}
        />

        {/* Radial glow behind text */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 900,
            height: 900,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${colors.primary.purple}20 0%, transparent 60%)`,
            filter: "blur(60px)",
            opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" }),
          }}
        />

        {/* Main Hook Text Container */}
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              textAlign: "center",
              transform: `scale(${hookScale})`,
              opacity: hookOpacity,
            }}
          >
            {/* Line 1: "Is Your School" */}
            <div
              style={{
                fontSize: typography.sizes.display,
                fontWeight: typography.weights.extrabold,
                color: colors.neutral.white,
                letterSpacing: typography.letterSpacing.tight,
                lineHeight: 1.1,
                transform: `translateY(${(1 - line1Y) * 40}px)`,
                textShadow: `0 4px 30px rgba(0,0,0,0.5)`,
              }}
            >
              Is Your School
            </div>

            {/* Line 2: "Still in the Past?" */}
            <div
              style={{
                marginTop: 15,
                transform: `scale(${Math.max(0, line2Scale)})`,
                opacity: line2Opacity,
              }}
            >
              <span
                style={{
                  fontSize: typography.sizes.hero,
                  fontWeight: typography.weights.extrabold,
                  letterSpacing: typography.letterSpacing.tight,
                  lineHeight: 1,
                }}
              >
                <GradientText
                  gradient={gradients.warm}
                  style={{
                    textShadow: `0 0 ${glowIntensity}px ${colors.primary.purple}80, 0 0 ${glowIntensity * 2}px ${colors.primary.purple}40`,
                    filter: `drop-shadow(0 0 ${glowIntensity * 0.5}px ${colors.primary.pink})`,
                  }}
                >
                  Still in the Past
                </GradientText>
                <span
                  style={{
                    display: "inline-block",
                    transform: `scale(${Math.max(0, questionMarkScale)})`,
                    color: colors.accent.orange,
                    textShadow: `0 0 30px ${colors.accent.orange}80`,
                  }}
                >
                  ?
                </span>
              </span>
            </div>
          </div>
        </AbsoluteFill>

        {/* Subtext - staggered word animation */}
        <Sequence from={Math.floor(fps * 2)} layout="none">
          <div
            style={{
              position: "absolute",
              bottom: 180,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              gap: 40,
              zIndex: 10,
            }}
          >
            {subTextItems.map((item, index) => {
              const itemDelay = index * 12;
              const { opacity, transform } = fadeIn(
                frame - fps * 2,
                itemDelay,
                15,
                "up",
                25
              );

              return (
                <span
                  key={item}
                  style={{
                    fontSize: typography.sizes.h4,
                    color: colors.neutral.gray300,
                    fontWeight: typography.weights.medium,
                    letterSpacing: typography.letterSpacing.wide,
                    opacity,
                    transform,
                  }}
                >
                  {item}
                </span>
              );
            })}
          </div>
        </Sequence>

        {/* Bottom accent line with animation */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 5,
            background: gradients.primaryHorizontal,
            transform: `scaleX(${interpolate(frame, [fps * 2.5, fps * 3.5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            transformOrigin: "center",
            boxShadow: `0 0 20px ${colors.primary.purple}, 0 0 40px ${colors.primary.pink}80`,
          }}
        />
      </AbsoluteFill>

      {/* Cinematic overlays */}
      <Vignette intensity={0.6} />
      <NoiseOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};
