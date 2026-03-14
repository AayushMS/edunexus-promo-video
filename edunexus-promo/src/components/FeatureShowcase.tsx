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
import {
  colors,
  typography,
  springPresets,
} from "../utils/design-tokens";
import { glowPulse, float, stagger } from "../utils/animations";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

type Feature = {
  persona: string;
  icon: string;
  title: string;
  subtitle: string;
  features: string[];
  gradient: string;
  accentColor: string;
  mockupItems: string[];
};

const features: Feature[] = [
  {
    persona: "FOR PARENTS",
    icon: "👨‍👩‍👧",
    title: "Stay Connected",
    subtitle: "Facebook-style activity feed",
    features: [
      "Real-time classroom moments",
      "One-tap leave requests",
      "Milestone celebrations",
    ],
    gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
    accentColor: "#3b82f6",
    mockupItems: ["📷 Photo shared", "📝 Assignment due", "🎉 Achievement!"],
  },
  {
    persona: "FOR STUDENTS",
    icon: "🎮",
    title: "Level Up Learning",
    subtitle: "Gamified education experience",
    features: ["XP & badge system", "Study squads", "Focus mode timer"],
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    accentColor: "#8b5cf6",
    mockupItems: ["⭐ +50 XP earned", "🏆 New badge!", "🔥 5 day streak"],
  },
  {
    persona: "FOR TEACHERS",
    icon: "✨",
    title: "Work Smarter",
    subtitle: "Efficiency-first tools",
    features: ["One-tap attendance", "Excel-style grading", "Offline support"],
    gradient: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
    accentColor: "#10b981",
    mockupItems: ["✓ Attendance saved", "📊 Grades synced", "📶 Works offline"],
  },
  {
    persona: "FOR PRE-SCHOOL",
    icon: "🌈",
    title: "Holistic Tracking",
    subtitle: "Developmental progress",
    features: ["5D radar charts", "Photo evidence logs", "Nepal ELDS aligned"],
    gradient: "linear-gradient(135deg, #f97316 0%, #eab308 100%)",
    accentColor: "#f97316",
    mockupItems: ["📈 Growth tracked", "📸 Photo log", "🎯 Milestones"],
  },
];

// Phone mockup component
const PhoneMockup: React.FC<{
  items: string[];
  accentColor: string;
  localFrame: number;
}> = ({ items, accentColor, localFrame }) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: 180,
        height: 360,
        background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f23 100%)",
        borderRadius: 28,
        border: "3px solid #333",
        padding: "40px 12px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${accentColor}20`,
      }}
    >
      {/* Notch */}
      <div
        style={{
          position: "absolute",
          top: 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 60,
          height: 6,
          background: "#333",
          borderRadius: 3,
        }}
      />

      {/* Mock notifications */}
      {items.map((item, i) => {
        const itemDelay = stagger(i, fps * 0.5, 15);
        const itemScale = spring({
          frame: localFrame - itemDelay,
          fps,
          config: springPresets.bouncy,
        });

        const itemOpacity = interpolate(
          localFrame,
          [itemDelay, itemDelay + 10],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={item}
            style={{
              background: "rgba(255,255,255,0.08)",
              padding: "12px 14px",
              borderRadius: 12,
              fontSize: 13,
              color: colors.neutral.gray200,
              fontWeight: typography.weights.medium,
              transform: `scale(${Math.max(0, itemScale)})`,
              opacity: itemOpacity,
              border: `1px solid ${accentColor}30`,
            }}
          >
            {item}
          </div>
        );
      })}

      {/* Bottom home indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 80,
          height: 4,
          background: "#444",
          borderRadius: 2,
        }}
      />
    </div>
  );
};

const FeatureCard: React.FC<{
  feature: Feature;
  index: number;
}> = ({ feature, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // frame is already relative to Sequence start (0 to FEATURE_DURATION-1)
  const localFrame = frame;

  // Card entrance animation
  const cardProgress = spring({
    frame: localFrame,
    fps,
    config: springPresets.smooth,
  });

  // Directional slide based on index
  const slideDirection = index % 2 === 0 ? -1 : 1;
  const slideX = interpolate(
    localFrame,
    [0, 25],
    [100 * slideDirection, 0],
    { extrapolateRight: "clamp" }
  );

  // Icon animation
  const iconScale = spring({
    frame: localFrame - 5,
    fps,
    config: springPresets.wobbly,
  });

  const iconRotation = interpolate(
    Math.sin((frame + index * 40) * 0.08),
    [-1, 1],
    [-5, 5]
  );

  // Glow effect
  const glowIntensity = glowPulse(localFrame, 0.1, 25, 50, index * 20);

  // Feature items stagger
  const featureItemAnimation = (itemIndex: number) => {
    const delay = fps * 0.6 + itemIndex * 10;
    const opacity = interpolate(
      localFrame,
      [delay, delay + 15],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    const x = interpolate(
      localFrame,
      [delay, delay + 15],
      [30, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return { opacity, x };
  };

  // Phone mockup animation
  const phoneScale = spring({
    frame: localFrame - fps * 0.3,
    fps,
    config: springPresets.gentle,
  });

  const phoneFloat = float(localFrame, 0.05, 8, index * 25);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        fontFamily,
      }}
    >
      {/* Background gradient orb */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${feature.accentColor}20 0%, transparent 55%)`,
          filter: "blur(120px)",
          opacity: cardProgress,
        }}
      />

      {/* Main card container */}
      <div
        style={{
          display: "flex",
          gap: 100,
          alignItems: "center",
          transform: `scale(${cardProgress}) translateX(${slideX}px)`,
          opacity: cardProgress,
        }}
      >
        {/* Left side - Icon, persona, and content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 25,
            maxWidth: 550,
          }}
        >
          {/* Icon and persona row */}
          <div style={{ display: "flex", alignItems: "center", gap: 25 }}>
            {/* Icon container */}
            <div
              style={{
                width: 130,
                height: 130,
                borderRadius: 32,
                background: feature.gradient,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: `0 0 ${glowIntensity}px ${feature.accentColor}60, 0 15px 40px rgba(0,0,0,0.4)`,
                transform: `scale(${Math.max(0, iconScale)}) rotate(${iconRotation}deg)`,
                position: "relative",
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
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)",
                  borderRadius: "32px 32px 0 0",
                }}
              />
              <span style={{ fontSize: 70, position: "relative", zIndex: 1 }}>
                {feature.icon}
              </span>
            </div>

            {/* Persona badge */}
            <div
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                padding: "12px 28px",
                borderRadius: 30,
                border: `1px solid ${feature.accentColor}40`,
                backdropFilter: "blur(10px)",
              }}
            >
              <span
                style={{
                  fontSize: 15,
                  fontWeight: typography.weights.bold,
                  color: feature.accentColor,
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                }}
              >
                {feature.persona}
              </span>
            </div>
          </div>

          {/* Title and subtitle */}
          <div>
            <h2
              style={{
                fontSize: typography.sizes.h2 + 4,
                fontWeight: typography.weights.extrabold,
                color: colors.neutral.white,
                margin: 0,
                marginBottom: 12,
                textShadow: "0 4px 20px rgba(0,0,0,0.4)",
              }}
            >
              {feature.title}
            </h2>
            <p
              style={{
                fontSize: typography.sizes.body,
                color: colors.neutral.gray400,
                margin: 0,
                fontWeight: typography.weights.medium,
              }}
            >
              {feature.subtitle}
            </p>
          </div>

          {/* Feature list */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              marginTop: 10,
            }}
          >
            {feature.features.map((item, itemIndex) => {
              const { opacity, x } = featureItemAnimation(itemIndex);

              return (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    opacity,
                    transform: `translateX(${x}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: feature.gradient,
                      boxShadow: `0 0 15px ${feature.accentColor}80`,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: typography.sizes.body - 2,
                      color: colors.neutral.gray200,
                      fontWeight: typography.weights.medium,
                    }}
                  >
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right side - Phone mockup */}
        <div
          style={{
            transform: `scale(${Math.max(0, phoneScale)}) translateY(${phoneFloat}px)`,
          }}
        >
          <PhoneMockup
            items={feature.mockupItems}
            accentColor={feature.accentColor}
            localFrame={localFrame}
          />
        </div>
      </div>

      {/* Page indicator dots */}
      <div
        style={{
          position: "absolute",
          bottom: 55,
          display: "flex",
          gap: 14,
        }}
      >
        {features.map((_, i) => {
          const isActive = i === index;
          const dotScale = isActive
            ? spring({
                frame: localFrame,
                fps,
                config: springPresets.bouncy,
              })
            : 1;

          return (
            <div
              key={i}
              style={{
                width: isActive ? 45 : 12,
                height: 12,
                borderRadius: 6,
                background: isActive
                  ? feature.gradient
                  : "rgba(255, 255, 255, 0.25)",
                transform: `scale(${dotScale})`,
                boxShadow: isActive
                  ? `0 0 15px ${feature.accentColor}60`
                  : "none",
                transition: "width 0.3s ease",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const FeatureShowcase: React.FC = () => {
  const { fps } = useVideoConfig();

  // Each feature gets 5 seconds
  const FEATURE_DURATION = 5 * fps;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${colors.neutral.dark900} 0%, ${colors.neutral.dark700} 100%)`,
      }}
    >
      {features.map((feature, index) => (
        <Sequence
          key={feature.title}
          from={index * FEATURE_DURATION}
          durationInFrames={FEATURE_DURATION}
          premountFor={fps}
        >
          <FeatureCard
            feature={feature}
            index={index}
          />
        </Sequence>
      ))}

      {/* Cinematic overlays */}
      <Vignette intensity={0.4} />
      <NoiseOverlay opacity={0.02} />
    </AbsoluteFill>
  );
};
