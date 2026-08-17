import type { ComponentType } from "react";
import type { Metric, Score, ScoreBarProps } from "./../../types";
import { scoreBands } from "./scoreBands";

type ScorecardSlideProps = {
  metrics: Metric[];
  scores: Score[];
  ScoreBar: ComponentType<ScoreBarProps>;
  animate: boolean;
};

const DANGER = scoreBands.find((band) => band.id === "high")?.hex ?? "#E06C75";

const ScorecardSlide = ({
  metrics,
  scores,
  ScoreBar,
  animate,
}: ScorecardSlideProps) => (
  <div>
    <div className="grid grid-cols-2 gap-px bg-white/10 mb-7 sm:mb-8">
      {metrics.map((metric) => (
        <div key={metric.id} className="bg-[#14130f] p-3 sm:p-4">
          <p className="font-mono-data text-[10px] sm:text-[11px] text-white/40 tracking-wider sm:tracking-widest uppercase leading-snug">
            {metric.label}
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-semibold tabular-nums">
            <span
              style={metric.tone === "danger" ? { color: DANGER } : undefined}
            >
              {metric.value}
            </span>
            {metric.suffix ? (
              <span className="text-sm font-normal text-white/40">
                {metric.suffix}
              </span>
            ) : null}
          </p>
        </div>
      ))}
    </div>

    {scores.map((score) => (
      <ScoreBar
        key={score.label}
        label={score.label}
        value={score.value}
        animate={animate}
      />
    ))}

    <p className="text-[12px] text-white/40 leading-relaxed mt-6">
      Scored 0&ndash;100 against evidence gathered in discovery. Anything below
      50 is flagged for remediation.
    </p>
  </div>
);

export default ScorecardSlide;
