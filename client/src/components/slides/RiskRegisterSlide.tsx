import type { Risk } from "./../../types";
import { severityLabels, severityStyles } from "./scoreBands";

type RiskRegisterSlideProps = {
  risks: Risk[];
  totalRisks: number;
};

const RiskRegisterSlide = ({ risks, totalRisks }: RiskRegisterSlideProps) => (
  <div>
    <p className="text-[12px] text-white/40 leading-relaxed mb-4">
      {risks.length} of {totalRisks} shown, ordered by exposure.
    </p>

    <ul className="border-t border-white/10">
      {risks.map((risk) => (
        <li
          key={risk.id}
          className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 border-b border-white/10 py-4"
        >
          <span
            className={`self-start shrink-0 sm:w-[74px] sm:text-center border font-mono-data text-[10px] sm:text-[11px] tracking-wider sm:tracking-widest uppercase px-2 py-1 ${
              severityStyles[risk.severity]
            }`}
          >
            {severityLabels[risk.severity]}
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] sm:text-base text-white leading-snug text-pretty">
              {risk.title}
            </span>
            <span className="block text-[13px] text-white/45 mt-1">
              {risk.meta}
            </span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

export default RiskRegisterSlide;
