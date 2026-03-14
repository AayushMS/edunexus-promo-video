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
import { glowPulse, pulse, float } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Radial reveal effect
  const revealProgress = interpolate(
    frame,
    [0, fps * 1],
    [0, 100],
    { extrapolateRight: "clamp" }
  );

  // Tagline animation
  const tagline1Scale = spring({
    frame: frame - fps * 1,
    fps,
    config: springPresets.smooth,
  });

  const tagline1Opacity = interpolate(
    frame,
    [fps * 1, fps * 1.3],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // CTA Button animation
  const ctaScale = spring({
    frame: frame - fps * 2,
    fps,
    config: springPresets.bouncy,
  });

  // Button pulse effect - attention grabbing
  const buttonPulse = pulse(frame, 0.15, 0.97, 1.03);
  const buttonGlow = glowPulse(frame, 0.12, 30, 60);

  // Button shimmer effect
  const shimmerPosition = interpolate(
    frame,
    [fps * 2, fps * 2 + 60],
    [-100, 200],
    { extrapolateRight: "extend" }
  ) % 300;

  // Closing message animation
  const closingOpacity = interpolate(
    frame,
    [fps * 3.2, fps * 3.7],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const closingY = spring({
    frame: frame - fps * 3.2,
    fps,
    config: springPresets.gentle,
  });

  // Heart beat animation
  const heartBeat = pulse(frame - fps * 3.5, 0.25, 0.9, 1.15);

  // Hashtags animation
  const hashtagsOpacity = interpolate(
    frame,
    [fps * 4.5, fps * 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Final fade out for smooth ending
  const finalFade = interpolate(
    frame,
    [durationInFrames - 25, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Background gradient animation
  const gradientRotation = interpolate(frame, [0, durationInFrames], [135, 145]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientRotation}deg, ${colors.neutral.dark900} 0%, ${colors.neutral.dark600} 50%, ${colors.neutral.dark900} 100%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        opacity: finalFade,
        overflow: "hidden",
      }}
    >
      {/* Animated particles - falling confetti effect */}
      <ParticleField
        count={60}
        colors={[colors.primary.purple, colors.primary.pink, colors.primary.blue, colors.accent.orange]}
        direction="down"
        minOpacity={0.2}
        maxOpacity={0.5}
        blur={1}
      />

      {/* Central glow burst */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -55%)",
          width: revealProgress * 12,
          height: revealProgress * 12,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.purple}30 0%, transparent 60%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Secondary glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "15%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.pink}15 0%, transparent 60%)`,
          filter: "blur(80px)",
          transform: `translateY(${float(frame, 0.03, 30, 0)}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "10%",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.blue}15 0%, transparent 60%)`,
          filter: "blur(80px)",
          transform: `translateY(${float(frame, 0.04, 25, 50)}px)`,
        }}
      />

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <Logo size="large" delay={0} animated={true} />

        {/* Tagline */}
        <Sequence from={fps} layout="none">
          <div
            style={{
              transform: `scale(${Math.max(0, tagline1Scale)})`,
              opacity: tagline1Opacity,
            }}
          >
            <p
              style={{
                fontSize: typography.sizes.h3 + 2,
                color: colors.neutral.gray100,
                margin: 0,
                fontWeight: typography.weights.semibold,
                textAlign: "center",
              }}
            >
              Experience Education,{" "}
              <GradientText gradient={gradients.warm}>Reimagined</GradientText>
            </p>
          </div>
        </Sequence>

        {/* CTA Button */}
        <Sequence from={fps * 2} layout="none">
          <div
            style={{
              transform: `scale(${Math.max(0, ctaScale) * buttonPulse})`,
              marginTop: 15,
            }}
          >
            <div
              style={{
                background: gradients.primary,
                padding: "26px 70px",
                borderRadius: 60,
                boxShadow: `0 0 ${buttonGlow}px ${colors.primary.purple}60, 0 15px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Shimmer effect */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: `${shimmerPosition}%`,
                  width: "30%",
                  height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                  transform: "skewX(-20deg)",
                }}
              />

              <span
                style={{
                  fontSize: typography.sizes.body + 4,
                  fontWeight: typography.weights.bold,
                  color: colors.neutral.white,
                  letterSpacing: typography.letterSpacing.wide,
                  position: "relative",
                  zIndex: 1,
                  textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              >
                Explore Demo
              </span>
            </div>
          </div>
        </Sequence>

        {/* Made with love for Nepal */}
        <Sequence from={Math.floor(fps * 3.2)} layout="none">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              opacity: closingOpacity,
              transform: `translateY(${(1 - closingY) * 25}px)`,
              marginTop: 20,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: typography.sizes.body - 2,
                  color: colors.neutral.gray400,
                  fontWeight: typography.weights.medium,
                }}
              >
                Made with
              </span>
              <span
                style={{
                  fontSize: 28,
                  transform: `scale(${heartBeat})`,
                  display: "inline-block",
                  filter: `drop-shadow(0 0 8px ${colors.accent.red})`,
                }}
              >
                ❤️
              </span>
              <span
                style={{
                  fontSize: typography.sizes.body - 2,
                  color: colors.neutral.gray400,
                  fontWeight: typography.weights.medium,
                }}
              >
                for Nepal
              </span>
            </div>

            {/* Nepali text */}
            <p
              style={{
                fontSize: typography.sizes.small,
                color: colors.neutral.gray600,
                margin: 0,
                fontWeight: typography.weights.medium,
              }}
            >
              नेपालको लागि ❤️ सँग बनाइएको
            </p>
          </div>
        </Sequence>

        {/* Hashtags */}
        <Sequence from={Math.floor(fps * 4.5)} layout="none">
          <div
            style={{
              display: "flex",
              gap: 20,
              opacity: hashtagsOpacity,
              marginTop: 10,
            }}
          >
            {["#EduNexus", "#EducationReimagined", "#Nepal"].map(
              (tag, index) => {
                const tagFloat = float(frame, 0.07, 4, index * 20);

                return (
                  <span
                    key={tag}
                    style={{
                      fontSize: typography.sizes.small - 2,
                      color: colors.neutral.gray500,
                      fontWeight: typography.weights.medium,
                      background: "rgba(255,255,255,0.05)",
                      padding: "8px 16px",
                      borderRadius: 20,
                      border: "1px solid rgba(255,255,255,0.08)",
                      transform: `translateY(${tagFloat}px)`,
                    }}
                  >
                    {tag}
                  </span>
                );
              }
            )}
          </div>
        </Sequence>
      </div>

      {/* Bottom gradient bar - dramatic finale */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          background: `linear-gradient(90deg, ${colors.primary.purple} 0%, ${colors.primary.pink} 35%, ${colors.accent.orange} 65%, ${colors.accent.yellow} 100%)`,
          boxShadow: `0 0 30px ${colors.primary.purple}, 0 0 60px ${colors.primary.pink}80`,
          transform: `scaleX(${interpolate(frame, [fps * 0.5, fps * 1.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
          transformOrigin: "center",
        }}
      />

      {/* Cinematic overlays */}
      <Vignette intensity={0.5} />
      <NoiseOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};
