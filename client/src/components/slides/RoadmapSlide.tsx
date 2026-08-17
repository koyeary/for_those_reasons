import type { ProjectionPoint, RoadmapPhase } from "../../types";
import { bandFor } from "./scoreBands";

type RoadmapSlideProps = {
  phases: RoadmapPhase[];
  projection: ProjectionPoint[];
  active: boolean;
  risksClosed: number;
  totalRisks: number;
};

const RoadmapSlide = ({
  phases,
  projection,
  active,
  risksClosed,
  totalRisks,
}: RoadmapSlideProps) => {
  const segments = projection.map((point, i) => ({
    id: point.id,
    from: i === 0 ? 0 : projection[i - 1].score,
    width: point.score - (i === 0 ? 0 : projection[i - 1].score),
    band: bandFor(point.score),
    isBaseline: i === 0,
  }));

  const crossing = projection.find(
    (point, i) =>
      i > 0 && bandFor(point.score).id !== bandFor(projection[i - 1].score).id,
  );

  return (
    <div>
      <p className="text-[12px] text-white/40 leading-relaxed mb-5">
        {risksClosed} of {totalRisks} risks closed over six months.
      </p>

      <div className="border border-white/10 bg-white/5 p-4 sm:p-5 mb-8">
        <p className="font-mono-data text-[11px] text-white/40 tracking-wider sm:tracking-widest uppercase">
          Projected readiness
        </p>
        {crossing ? (
          <p className="text-[13px] text-white/45 mt-1 mb-5">
            Crosses into {bandFor(crossing.score).label.toLowerCase()} at{" "}
            {crossing.label.toLowerCase()}
          </p>
        ) : (
          <div className="mb-5" />
        )}

        <div
          className="relative h-2.5 rounded-full bg-white/10 overflow-hidden"
          role="img"
          aria-label={`Projected readiness rising from ${projection[0].score} to ${
            projection[projection.length - 1].score
          } out of 100 over six months.`}
        >
          {segments.map((segment, i) => (
            <div
              key={segment.id}
              className="absolute inset-y-0 motion-safe:transition-[width] motion-safe:duration-700 ease-out"
              style={{
                left: `${segment.from}%`,
                width: active ? `${segment.width}%` : "0%",
                transitionDelay: `${i * 160}ms`,
                backgroundColor: segment.band.hex,
                opacity: segment.isBaseline ? 1 : 0.55,
              }}
            />
          ))}
        </div>

        {/* Narrow screens: stack the milestones. Proportional ticks put
            Today and Month 1 about 30px apart on a 320px panel. */}
        <ul className="sm:hidden mt-4 space-y-2.5" aria-hidden="true">
          {projection.map((point) => (
            <li key={point.id} className="flex items-center gap-3">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: bandFor(point.score).hex }}
              />
              <span
                className="text-[15px] font-semibold tabular-nums leading-none w-7"
                style={{ color: bandFor(point.score).hex }}
              >
                {point.score}
              </span>
              <span className="font-mono-data text-[10px] text-white/40 tracking-wider uppercase">
                {point.label}
              </span>
            </li>
          ))}
        </ul>

        <div
          className="hidden sm:block relative h-12 mt-1.5"
          aria-hidden="true"
        >
          {projection.map((point) => (
            <div
              key={point.id}
              className="absolute -translate-x-1/2 text-center"
              style={{ left: `${point.score}%` }}
            >
              <div className="w-px h-2 bg-white/25 mx-auto mb-1.5" />
              <p
                className="text-[15px] font-semibold tabular-nums leading-none"
                style={{ color: bandFor(point.score).hex }}
              >
                {point.score}
              </p>
              <p className="font-mono-data text-[10px] text-white/40 tracking-wider uppercase mt-1 whitespace-nowrap">
                {point.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <ol className="border-t border-white/10">
        {phases.map((phase, i) => (
          <li key={phase.id} className="border-b border-white/10 py-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
              <span className="font-mono-data text-[11px] text-white/40 tracking-wider">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="text-base font-medium text-white">{phase.name}</h4>
              <span className="font-mono-data text-[11px] text-white/40 tracking-wider uppercase">
                {phase.window}
              </span>
            </div>
            <ul className="pl-5 sm:pl-8 space-y-2">
              {phase.items.map((item) => (
                <li
                  key={item.id}
                  className="text-[15px] text-white/85 leading-snug"
                >
                  {item.title}
                  <span className="text-[13px] text-white/40">
                    {" "}
                    · {item.meta}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <p className="text-[12px] text-white/40 leading-relaxed mt-6">
        Projections assume current team capacity with no additional headcount.
        Phase 3 sequencing depends on phase 2 completing.
      </p>
    </div>
  );
};

export default RoadmapSlide;
