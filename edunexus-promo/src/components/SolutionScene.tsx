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
import { Logo } from "./shared/Logo";
import { GradientText } from "./shared/GradientText";
import {
  colors,
  gradients,
  typography,
  springPresets,
} from "../utils/design-tokens";
import { fadeIn, glowPulse, float, pulse } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Background gradient orbs animation
  const orb1X = interpolate(frame, [0, durationInFrames], [15, 35]);
  const orb2X = interpolate(frame, [0, durationInFrames], [75, 55]);
  const orb3Y = interpolate(frame, [0, durationInFrames], [70, 50]);

  // Tagline animation
  const taglineProgress = spring({
    frame: frame - fps * 1.5,
    fps,
    config: springPresets.smooth,
  });

  // Nepal badge animation
  const nepalScale = spring({
    frame: frame - fps * 3,
    fps,
    config: springPresets.bouncy,
  });

  const nepalOpacity = interpolate(
    frame,
    [fps * 3, fps * 3.3],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Flag wave animation
  const flagWave = interpolate(
    Math.sin((frame - fps * 3) * 0.2),
    [-1, 1],
    [-3, 3]
  );

  // Bilingual badges animation
  const bilingualProgress = spring({
    frame: frame - fps * 4.2,
    fps,
    config: springPresets.quick,
  });

  // Badge hover effect
  const badge1Float = float(frame, 0.08, 4, 0);
  const badge2Float = float(frame, 0.08, 4, 30);

  // Subtitle animation
  const subtitleOpacity = interpolate(
    frame,
    [fps * 5.5, fps * 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const subtitleY = spring({
    frame: frame - fps * 5.5,
    fps,
    config: springPresets.gentle,
  });

  // Radial reveal animation
  const revealRadius = interpolate(
    frame,
    [0, fps * 1.5],
    [0, 150],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${colors.neutral.dark800} 0%, ${colors.neutral.dark600} 100%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Animated gradient orbs */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.purple}25 0%, transparent 65%)`,
          left: `${orb1X}%`,
          top: "5%",
          transform: "translateX(-50%)",
          filter: "blur(100px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.blue}20 0%, transparent 65%)`,
          left: `${orb2X}%`,
          top: `${orb3Y}%`,
          transform: "translateX(-50%)",
          filter: "blur(100px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.pink}15 0%, transparent 65%)`,
          right: "10%",
          bottom: "10%",
          filter: "blur(80px)",
        }}
      />

      {/* Subtle particles */}
      <ParticleField
        count={30}
        colors={[colors.primary.purple, colors.primary.pink]}
        direction="up"
        minOpacity={0.1}
        maxOpacity={0.25}
        blur={2}
      />

      {/* Center glow burst on logo reveal */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          width: revealRadius * 10,
          height: revealRadius * 10,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.purple}30 0%, transparent 70%)`,
          filter: "blur(40px)",
          opacity: interpolate(frame, [fps * 1, fps * 2], [0.8, 0.3], { extrapolateRight: "clamp" }),
        }}
      />

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 45,
          zIndex: 10,
        }}
      >
        {/* Logo with enhanced animation */}
        <Logo size="large" delay={0} animated={true} />

        {/* Tagline */}
        <Sequence from={Math.floor(fps * 1.5)} layout="none">
          <div
            style={{
              opacity: interpolate(taglineProgress, [0, 1], [0, 1]),
              transform: `translateY(${(1 - taglineProgress) * 30}px)`,
            }}
          >
            <p
              style={{
                fontSize: typography.sizes.h3 + 4,
                color: colors.neutral.gray100,
                margin: 0,
                fontWeight: typography.weights.semibold,
                letterSpacing: typography.letterSpacing.wide,
                textAlign: "center",
              }}
            >
              Experience Education,{" "}
              <GradientText gradient={gradients.warm}>
                Reimagined
              </GradientText>
            </p>
          </div>
        </Sequence>

        {/* Nepal-specific badge */}
        <Sequence from={fps * 3} layout="none">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 15,
              opacity: nepalOpacity,
              transform: `scale(${Math.max(0, nepalScale)})`,
              background: "rgba(255, 255, 255, 0.06)",
              padding: "18px 35px",
              borderRadius: 50,
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            <span
              style={{
                fontSize: 36,
                transform: `rotate(${flagWave}deg)`,
                display: "inline-block",
              }}
            >
              🇳🇵
            </span>
            <span
              style={{
                fontSize: typography.sizes.body,
                color: colors.neutral.gray200,
                fontWeight: typography.weights.semibold,
              }}
            >
              Built for Nepal's Schools
            </span>
          </div>
        </Sequence>

        {/* Bilingual badges */}
        <Sequence from={Math.floor(fps * 4.2)} layout="none">
          <div
            style={{
              display: "flex",
              gap: 25,
              opacity: interpolate(bilingualProgress, [0, 1], [0, 1]),
              transform: `scale(${Math.max(0, bilingualProgress)})`,
            }}
          >
            <div
              style={{
                background: `linear-gradient(135deg, ${colors.primary.purple}30, ${colors.primary.pink}30)`,
                padding: "14px 30px",
                borderRadius: 14,
                border: `1px solid ${colors.primary.purple}50`,
                transform: `translateY(${badge1Float}px)`,
                boxShadow: `0 0 20px ${colors.primary.purple}20`,
              }}
            >
              <span
                style={{
                  fontSize: typography.sizes.body - 2,
                  color: colors.neutral.white,
                  fontWeight: typography.weights.semibold,
                }}
              >
                English
              </span>
            </div>
            <div
              style={{
                background: `linear-gradient(135deg, ${colors.primary.purple}30, ${colors.primary.pink}30)`,
                padding: "14px 30px",
                borderRadius: 14,
                border: `1px solid ${colors.primary.pink}50`,
                transform: `translateY(${badge2Float}px)`,
                boxShadow: `0 0 20px ${colors.primary.pink}20`,
              }}
            >
              <span
                style={{
                  fontSize: typography.sizes.body - 2,
                  color: colors.neutral.white,
                  fontWeight: typography.weights.semibold,
                }}
              >
                नेपाली
              </span>
            </div>
          </div>
        </Sequence>

        {/* Subtitle with key features */}
        <Sequence from={Math.floor(fps * 5.5)} layout="none">
          <p
            style={{
              fontSize: typography.sizes.body,
              color: colors.neutral.gray400,
              margin: 0,
              textAlign: "center",
              maxWidth: 850,
              lineHeight: 1.6,
              opacity: subtitleOpacity,
              transform: `translateY(${(1 - subtitleY) * 20}px)`,
              fontWeight: typography.weights.medium,
            }}
          >
            A next-generation school management system with{" "}
            <span style={{ color: colors.primary.purple }}>gamification</span>,{" "}
            <span style={{ color: colors.primary.pink }}>parent engagement</span>, and{" "}
            <span style={{ color: colors.primary.blue }}>offline support</span>
          </p>
        </Sequence>
      </div>

      {/* Bottom accent bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          background: gradients.primary,
          transform: `scaleX(${interpolate(frame, [fps * 6, fps * 7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
          transformOrigin: "center",
          boxShadow: `0 0 30px ${colors.primary.purple}80`,
        }}
      />

      {/* Cinematic overlays */}
      <Vignette intensity={0.45} />
      <NoiseOverlay opacity={0.02} />
    </AbsoluteFill>
  );
};
