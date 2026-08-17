import { Severity } from "../../types";
export type BandId = "low" | "medium" | "high" | "critical";

export type Band = {
  id: BandId;
  label: string;
  min: number;
  hex: string;
  obligation: string;
};

export const scoreBands: Band[] = [
  {
    id: "low",
    label: "Healthy",
    min: 70,
    hex: "#7BC7A3",
    obligation: "No action. Review next assessment.",
  },
  {
    id: "medium",
    label: "Watch",
    min: 50,
    hex: "#E5C07B",
    obligation: "Remediate this quarter.",
  },
  {
    id: "high",
    label: "Flagged",
    min: 35,
    hex: "#E06C75",
    obligation: "Owner named, work starts this month.",
  },
  {
    id: "critical",
    label: "Severe",
    min: 0,
    hex: "#F28FA3",
    obligation: "Owner named, work starts this week.",
  },
];

export const INFO = "#6DB3F2";

export const bandFor = (value: number): Band =>
  scoreBands.find((band) => value >= band.min) ??
  scoreBands[scoreBands.length - 1];

export const severityStyles: Record<Severity, string> = {
  critical: "border-[#F28FA3]/50 bg-[#F28FA3]/15 text-[#F28FA3]",
  high: "border-[#E06C75]/50 bg-[#E06C75]/15 text-[#E06C75]",
  medium: "border-[#E5C07B]/50 bg-[#E5C07B]/15 text-[#E5C07B]",
  low: "border-[#7BC7A3]/50 bg-[#7BC7A3]/15 text-[#7BC7A3]",
  info: "border-[#6DB3F2]/50 bg-[#6DB3F2]/15 text-[#6DB3F2]",
};

export const severityLabels: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
  info: "Info",
};
