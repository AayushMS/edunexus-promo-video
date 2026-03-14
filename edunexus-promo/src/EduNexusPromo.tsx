import { AbsoluteFill, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "./components/HookScene";
import { PainPointsScene } from "./components/PainPointsScene";
import { SolutionScene } from "./components/SolutionScene";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { StatsScene } from "./components/StatsScene";
import { CTAScene } from "./components/CTAScene";

export const EduNexusPromo: React.FC = () => {
  const { fps } = useVideoConfig();

  // Scene durations in seconds
  const HOOK_DURATION = 5 * fps;        // 0-5 sec
  const PAIN_DURATION = 10 * fps;       // 5-15 sec
  const SOLUTION_DURATION = 10 * fps;   // 15-25 sec
  const FEATURES_DURATION = 20 * fps;   // 25-45 sec
  const STATS_DURATION = 7 * fps;       // 45-52 sec
  const CTA_DURATION = 8 * fps;         // 52-60 sec

  const TRANSITION_DURATION = 15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <TransitionSeries>
        {/* Scene 1: Hook - Grab attention immediately */}
        <TransitionSeries.Sequence durationInFrames={HOOK_DURATION} premountFor={fps}>
          <HookScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 2: Pain Points - Traditional school management problems */}
        <TransitionSeries.Sequence durationInFrames={PAIN_DURATION} premountFor={fps}>
          <PainPointsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 3: Introduce EduNexus as the solution */}
        <TransitionSeries.Sequence durationInFrames={SOLUTION_DURATION} premountFor={fps}>
          <SolutionScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 4: Feature showcase - 4 personas */}
        <TransitionSeries.Sequence durationInFrames={FEATURES_DURATION} premountFor={fps}>
          <FeatureShowcase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 5: Stats and social proof */}
        <TransitionSeries.Sequence durationInFrames={STATS_DURATION} premountFor={fps}>
          <StatsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 6: Call to action */}
        <TransitionSeries.Sequence durationInFrames={CTA_DURATION} premountFor={fps}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
