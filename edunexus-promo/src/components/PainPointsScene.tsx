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
import { GlassCard } from "./shared/GlassCard";
import { GradientText } from "./shared/GradientText";
import {
  colors,
  gradients,
  typography,
  springPresets,
} from "../utils/design-tokens";
import { fadeIn, shake, pulse, float, stagger, glowPulse } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

type PainPoint = {
  icon: string;
  title: string;
  description: string;
  color: string;
  gradient: string;
};

const painPoints: PainPoint[] = [
  {
    icon: "📋",
    title: "Endless Paperwork",
    description: "Forms, registers, reports... all manual entry",
    color: colors.accent.red,
    gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
  },
  {
    icon: "😤",
    title: "Frustrated Parents",
    description: "No visibility into child's daily progress",
    color: colors.accent.orange,
    gradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
  },
  {
    icon: "😴",
    title: "Bored Students",
    description: "No engagement, just administrative tools",
    color: colors.accent.yellow,
    gradient: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
  },
  {
    icon: "⏰",
    title: "Teachers Overworked",
    description: "Hours spent on data entry, not teaching",
    color: colors.primary.pink,
    gradient: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
  },
];

const PainPointCard: React.FC<{
  painPoint: PainPoint;
  index: number;
}> = ({ painPoint, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = stagger(index, 20, fps * 0.5);

  // Card entrance
  const cardScale = spring({
    frame: frame - delay,
    fps,
    config: springPresets.bouncy,
  });

  const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Directional entrance
  const isLeft = index % 2 === 0;
  const entranceX = interpolate(
    frame,
    [delay, delay + 25],
    [isLeft ? -80 : 80, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Shake animation for frustration emphasis
  const shakeX = shake(frame, delay + 20, 25, 5);

  // Icon animation
  const iconScale = spring({
    frame: frame - delay - 5,
    fps,
    config: { damping: 8, stiffness: 180 },
  });

  const iconRotation = interpolate(
    Math.sin((frame - delay) * 0.15),
    [-1, 1],
    [-8, 8]
  );

  // Floating effect after entrance
  const floatY = frame > delay + 30 ? float(frame, 0.05, 4, index * 15) : 0;

  // Glow intensity
  const glowIntensity = glowPulse(frame, 0.1, 15, 35, index * 20);

  // Border shimmer
  const borderOpacity = interpolate(
    Math.sin((frame + index * 30) * 0.08),
    [-1, 1],
    [0.3, 0.6]
  );

  return (
    <div
      style={{
        width: 420,
        padding: 35,
        borderRadius: 24,
        background: "rgba(255, 255, 255, 0.04)",
        border: `2px solid`,
        borderColor: `${painPoint.color}${Math.round(borderOpacity * 255).toString(16).padStart(2, '0')}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        transform: `scale(${Math.max(0, cardScale)}) translateX(${entranceX + shakeX}px) translateY(${floatY}px)`,
        opacity: cardOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        boxShadow: `0 0 ${glowIntensity}px ${painPoint.color}30, 0 20px 40px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
      }}
    >
      {/* Icon container with gradient background */}
      <div
        style={{
          width: 90,
          height: 90,
          borderRadius: 20,
          background: painPoint.gradient,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${Math.max(0, iconScale)}) rotate(${iconRotation}deg)`,
          boxShadow: `0 0 ${glowIntensity}px ${painPoint.color}60, 0 10px 25px rgba(0, 0, 0, 0.3)`,
        }}
      >
        <span style={{ fontSize: 48 }}>{painPoint.icon}</span>
      </div>

      <h3
        style={{
          fontSize: typography.sizes.body + 4,
          fontWeight: typography.weights.bold,
          color: painPoint.color,
          margin: 0,
          textAlign: "center",
          textShadow: `0 0 20px ${painPoint.color}40`,
        }}
      >
        {painPoint.title}
      </h3>
      <p
        style={{
          fontSize: typography.sizes.small,
          color: colors.neutral.gray300,
          margin: 0,
          textAlign: "center",
          lineHeight: 1.5,
          fontWeight: typography.weights.medium,
        }}
      >
        {painPoint.description}
      </p>
    </div>
  );
};

export const PainPointsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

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

  // Red warning pulse in background - more dramatic
  const warningPulse = interpolate(
    Math.sin(frame * 0.08),
    [-1, 1],
    [0.02, 0.12]
  );

  // Danger stripes animation
  const stripesOffset = frame * 0.5;
  const stripesOpacity = interpolate(
    frame,
    [fps * 5, fps * 6],
    [0, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // "There's a better way" animation
  const betterWayScale = spring({
    frame: frame - fps * 7.5,
    fps,
    config: springPresets.bouncy,
  });

  const betterWayGlow = glowPulse(frame - fps * 7.5, 0.15, 20, 50);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, ${colors.accent.red}${Math.round(warningPulse * 255).toString(16).padStart(2, '0')} 0%, ${colors.neutral.dark900} 70%)`,
        fontFamily,
        padding: 60,
        overflow: "hidden",
      }}
    >
      {/* Animated danger stripes at top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 10,
          background: `repeating-linear-gradient(45deg, ${colors.accent.red} 0px, ${colors.accent.red} 25px, ${colors.neutral.dark900} 25px, ${colors.neutral.dark900} 50px)`,
          backgroundPosition: `${stripesOffset}px 0`,
          opacity: stripesOpacity,
        }}
      />

      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accent.red}15 0%, transparent 60%)`,
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accent.orange}15 0%, transparent 60%)`,
          filter: "blur(60px)",
        }}
      />

      {/* Title */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 50,
          transform: `scale(${titleScale}) translateY(${(1 - titleY) * -40}px)`,
          zIndex: 10,
          position: "relative",
        }}
      >
        <h2
          style={{
            fontSize: typography.sizes.h1,
            fontWeight: typography.weights.extrabold,
            color: colors.neutral.white,
            margin: 0,
            marginBottom: 15,
            textShadow: "0 4px 20px rgba(0,0,0,0.5)",
          }}
        >
          Sound{" "}
          <GradientText gradient="linear-gradient(90deg, #ef4444, #f97316)">
            Familiar
          </GradientText>
          ?
        </h2>
        <p
          style={{
            fontSize: typography.sizes.body,
            color: colors.neutral.gray400,
            margin: 0,
            fontWeight: typography.weights.medium,
          }}
        >
          The challenges schools face every day
        </p>
      </div>

      {/* Pain Point Cards Grid */}
      <Sequence from={15} layout="none">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 45,
            justifyItems: "center",
            alignItems: "center",
            flex: 1,
            paddingLeft: 80,
            paddingRight: 80,
            zIndex: 10,
            position: "relative",
          }}
        >
          {painPoints.map((painPoint, index) => (
            <PainPointCard
              key={painPoint.title}
              painPoint={painPoint}
              index={index}
            />
          ))}
        </div>
      </Sequence>

      {/* "There's a better way" - hopeful transition */}
      <Sequence from={Math.floor(fps * 7.5)} layout="none">
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 0,
            right: 0,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <p
            style={{
              fontSize: typography.sizes.h3,
              fontWeight: typography.weights.bold,
              margin: 0,
              transform: `scale(${Math.max(0, betterWayScale)})`,
            }}
          >
            <GradientText
              gradient={gradients.primary}
              style={{
                textShadow: `0 0 ${betterWayGlow}px ${colors.primary.purple}`,
              }}
            >
              There's a better way...
            </GradientText>
          </p>
        </div>
      </Sequence>

      {/* Cinematic overlays */}
      <Vignette intensity={0.5} color="30, 0, 0" />
      <NoiseOverlay opacity={0.03} />
    </AbsoluteFill>
  );
};
