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
import { GradientText } from "./shared/GradientText";
import {
  colors,
  gradients,
  typography,
  springPresets,
} from "../utils/design-tokens";
import { float, stagger, glowPulse, animatedCounter } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

type Stat = {
  value: string;
  label: string;
  icon: string;
  color: string;
  gradient: string;
};

const stats: Stat[] = [
  {
    value: "500+",
    label: "Students",
    icon: "👨‍🎓",
    color: colors.primary.blue,
    gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
  },
  {
    value: "20+",
    label: "Teachers",
    icon: "👩‍🏫",
    color: colors.accent.green,
    gradient: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
  },
  {
    value: "30+",
    label: "Badges",
    icon: "🏆",
    color: colors.accent.orange,
    gradient: "linear-gradient(135deg, #f97316 0%, #eab308 100%)",
  },
  {
    value: "100%",
    label: "Bilingual",
    icon: "🌐",
    color: colors.primary.purple,
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
  },
];

const AnimatedNumber: React.FC<{
  value: string;
  delay: number;
  color: string;
}> = ({ value, delay, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Extract numeric part and suffix
  const numericMatch = value.match(/(\d+)/);
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = value.replace(/\d+/, "");

  const displayNumber = animatedCounter(frame, fps, delay, numericValue, 50);

  // Glow effect when counting
  const isAnimating = frame > delay && frame < delay + fps * 1.5;
  const countingGlow = isAnimating ? glowPulse(frame, 0.3, 20, 50, delay) : 30;

  return (
    <span
      style={{
        fontSize: typography.sizes.h1 + 8,
        fontWeight: typography.weights.extrabold,
        color: color,
        textShadow: `0 0 ${countingGlow}px ${color}60, 0 4px 20px rgba(0,0,0,0.3)`,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {displayNumber}
      {suffix}
    </span>
  );
};

const StatCard: React.FC<{
  stat: Stat;
  index: number;
}> = ({ stat, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = stagger(index, 15, 12);

  // Card entrance
  const cardScale = spring({
    frame: frame - delay,
    fps,
    config: springPresets.bouncy,
  });

  const cardOpacity = interpolate(
    frame,
    [delay, delay + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Entrance from bottom
  const cardY = interpolate(
    frame,
    [delay, delay + 25],
    [60, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Floating animation after entrance
  const floatY = frame > delay + 30 ? float(frame, 0.06, 6, index * 20) : 0;

  // Icon animation
  const iconScale = spring({
    frame: frame - delay - 5,
    fps,
    config: springPresets.wobbly,
  });

  const iconBounce = float(frame, 0.1, 3, index * 15);

  // Border shimmer
  const borderOpacity = interpolate(
    Math.sin((frame + index * 25) * 0.1),
    [-1, 1],
    [0.2, 0.5]
  );

  // Glow intensity
  const glowIntensity = glowPulse(frame, 0.08, 15, 30, index * 15);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        padding: "45px 50px",
        background: "rgba(255, 255, 255, 0.04)",
        borderRadius: 28,
        border: `2px solid ${stat.color}${Math.round(borderOpacity * 255).toString(16).padStart(2, '0')}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        minWidth: 200,
        transform: `scale(${Math.max(0, cardScale)}) translateY(${cardY + floatY}px)`,
        opacity: cardOpacity,
        boxShadow: `0 0 ${glowIntensity}px ${stat.color}25, 0 25px 50px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)`,
        position: "relative",
      }}
    >
      {/* Gradient accent at top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "20%",
          right: "20%",
          height: 3,
          background: stat.gradient,
          borderRadius: "0 0 4px 4px",
          opacity: cardScale,
        }}
      />

      {/* Icon with background */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          background: `${stat.color}15`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${Math.max(0, iconScale)}) translateY(${iconBounce}px)`,
          border: `1px solid ${stat.color}30`,
        }}
      >
        <span style={{ fontSize: 44 }}>{stat.icon}</span>
      </div>

      <AnimatedNumber value={stat.value} delay={delay + 10} color={stat.color} />

      <span
        style={{
          fontSize: typography.sizes.body - 2,
          color: colors.neutral.gray300,
          fontWeight: typography.weights.semibold,
          letterSpacing: typography.letterSpacing.wide,
          textTransform: "uppercase",
        }}
      >
        {stat.label}
      </span>
    </div>
  );
};

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleScale = spring({
    frame,
    fps,
    config: springPresets.smooth,
  });

  const titleY = spring({
    frame,
    fps,
    config: springPresets.gentle,
  });

  // Testimonial animation
  const testimonialDelay = fps * 4;
  const testimonialOpacity = interpolate(
    frame,
    [testimonialDelay, testimonialDelay + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const testimonialY = spring({
    frame: frame - testimonialDelay,
    fps,
    config: springPresets.gentle,
  });

  // Star rating animation
  const starAnimations = Array.from({ length: 5 }, (_, i) => {
    const starDelay = testimonialDelay + 15 + i * 6;
    return spring({
      frame: frame - starDelay,
      fps,
      config: springPresets.bouncy,
    });
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${colors.neutral.dark900} 0%, ${colors.neutral.dark800} 100%)`,
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.purple}10 0%, transparent 60%)`,
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.primary.blue}10 0%, transparent 60%)`,
          filter: "blur(80px)",
        }}
      />

      {/* Content container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 60,
          zIndex: 10,
        }}
      >
        {/* Title */}
        <div
          style={{
            textAlign: "center",
            transform: `scale(${titleScale}) translateY(${(1 - titleY) * -30}px)`,
          }}
        >
          <h2
            style={{
              fontSize: typography.sizes.h2 + 6,
              fontWeight: typography.weights.extrabold,
              color: colors.neutral.white,
              margin: 0,
              marginBottom: 12,
              textShadow: "0 4px 20px rgba(0,0,0,0.4)",
            }}
          >
            Ready to{" "}
            <GradientText gradient={gradients.primary}>Transform</GradientText>{" "}
            Your School?
          </h2>
          <p
            style={{
              fontSize: typography.sizes.body - 2,
              color: colors.neutral.gray500,
              margin: 0,
              fontWeight: typography.weights.medium,
            }}
          >
            Join schools already using EduNexus
          </p>
        </div>

        {/* Stats Grid */}
        <Sequence from={15} layout="none">
          <div
            style={{
              display: "flex",
              gap: 35,
              justifyContent: "center",
            }}
          >
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </Sequence>

        {/* Testimonial */}
        <Sequence from={testimonialDelay} layout="none">
          <div
            style={{
              opacity: testimonialOpacity,
              transform: `translateY(${(1 - testimonialY) * 30}px)`,
              textAlign: "center",
              maxWidth: 750,
              background: "rgba(255, 255, 255, 0.03)",
              padding: "35px 50px",
              borderRadius: 24,
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(10px)",
            }}
          >
            <p
              style={{
                fontSize: typography.sizes.body,
                color: colors.neutral.gray300,
                fontStyle: "italic",
                lineHeight: 1.7,
                margin: 0,
                marginBottom: 20,
              }}
            >
              "Finally, a school management system that understands
              <br />
              Nepal's unique education needs"
            </p>

            {/* Animated star rating */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                marginBottom: 10,
              }}
            >
              {starAnimations.map((scale, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 24,
                    color: colors.accent.orange,
                    transform: `scale(${Math.max(0, scale)})`,
                    textShadow: `0 0 10px ${colors.accent.orange}60`,
                  }}
                >
                  ★
                </span>
              ))}
            </div>

            <span
              style={{
                fontSize: typography.sizes.small,
                color: colors.neutral.gray500,
                fontWeight: typography.weights.medium,
              }}
            >
              From early pilot schools
            </span>
          </div>
        </Sequence>
      </div>

      {/* Bottom gradient line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: gradients.primaryHorizontal,
          transform: `scaleX(${interpolate(frame, [fps * 5, fps * 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
          transformOrigin: "center",
          boxShadow: `0 0 25px ${colors.primary.purple}80`,
        }}
      />

      {/* Cinematic overlays */}
      <Vignette intensity={0.45} />
      <NoiseOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};
