export type Score = {
  label: string;
  value: number;
};

export type Disposition = "Remediate" | "Contain" | "Accept";

export type ScoreBarProps = {
  label: string;
  value: number;
  animate: boolean;
};

export type Metric = {
  id: string;
  label: string;
  value: string;
  suffix?: string;
  tone?: "default" | "danger";
};

export type Severity = "critical" | "high" | "medium" | "low" | "info";

export type Risk = {
  id: string;
  severity: Severity;
  title: string;
  meta: string;
  dimension: string;
  principalDays: number;
  interestDaysPerMonth: number;
  costNote: string;
};

export type RoadmapItem = {
  id: string;
  title: string;
  meta: string;
};

export type RoadmapPhase = {
  id: string;
  name: string;
  window: string;
  items: RoadmapItem[];
};

export type ProjectionPoint = {
  id: string;
  label: string;
  score: number;
};
