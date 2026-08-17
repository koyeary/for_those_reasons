import type { ComponentType, RefObject } from "react";
import Carousel, { type CarouselSlide } from "./Carousel";
import ScorecardSlide from "./slides/ScorecardSlide";
import RiskRegisterSlide from "./slides/RiskRegisterSlide";
import RoadmapSlide from "./slides/RoadmapSlide";
//import DebtRegister from "./slides/DebtRegister";
import {
  SAMPLE_CLIENT,
  sampleMetrics,
  samplePhases,
  sampleProjection,
  sampleRisks,
  sampleScores,
} from "./sampleData";
import type { ScoreBarProps } from "./../types";

type AssessmentProps = {
  scoresRef: RefObject<HTMLDivElement | null>;
  scoresVisible: boolean;
  ScoreBar: ComponentType<ScoreBarProps>;
};

const TOTAL_RISKS = 17;
const RISKS_CLOSED = 9;

const copy = {
  eyebrow: "due diligence",
  heading: "Architectural Fitness Report",
  lede: "Our in-depth due diligence assessment is a clear picture of where risk is accumulating, where architecture is strong, and whether your choices and situation are aligned with your strategy. Sample data.",
  detail:
    "In your executive summary, we score eight dimensions of architectural readiness. The full assessment goes deeper. You'll be able to identify constraints, risks, dependencies, and the decisions that matter most for your next stage of growth. The included items represent only a part of the final deliverable.",
};

const Assessment = ({
  scoresRef,
  scoresVisible,
  ScoreBar,
}: AssessmentProps) => {
  const slides: CarouselSlide[] = [
    {
      id: "scorecard",
      label: "Scorecard",
      title: "Architecture readiness scorecard",
      render: (active) => (
        <ScorecardSlide
          metrics={sampleMetrics}
          scores={sampleScores}
          ScoreBar={ScoreBar}
          animate={scoresVisible && active}
        />
      ),
    },
    {
      id: "risks",
      label: "Risks",
      title: "Top risks by exposure",
      render: () => (
        <RiskRegisterSlide risks={sampleRisks} totalRisks={TOTAL_RISKS} />
      ),
    },
    /*     {
      id: "techdebt",
      label: "Tech Debt",
      title: "Technical debt register",
      render: () => <DebtRegister />,
    }, */
    {
      id: "roadmap",
      label: "Roadmap",
      title: "Remediation roadmap",
      render: (active) => (
        <RoadmapSlide
          phases={samplePhases}
          projection={sampleProjection}
          active={active}
          risksClosed={RISKS_CLOSED}
          totalRisks={TOTAL_RISKS}
        />
      ),
    },
  ];

  return (
    <section
      id="assessment"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#0e0d0b] text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-10 sm:gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-2 lg:sticky lg:top-24">
            <p className="font-mono-data text-[11px] sm:text-[12px] text-white/40 tracking-wider sm:tracking-widest uppercase mb-4">
              {copy.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-5 sm:mb-6 text-balance">
              {copy.heading}
            </h2>
            <p className="text-white text-lg sm:text-xl leading-relaxed mb-6 text-pretty">
              {copy.lede}
            </p>
            <p className="text-base text-white/50 leading-relaxed mt-5">
              {copy.detail}
            </p>
          </div>

          <div
            ref={scoresRef}
            className="lg:col-span-3 bg-white/5 p-4 sm:p-6 lg:p-10"
          >
            <Carousel
              slides={slides}
              eyebrow={`${SAMPLE_CLIENT} — sample data`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assessment;
