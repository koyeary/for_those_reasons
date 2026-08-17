import type {
  Metric,
  ProjectionPoint,
  Risk,
  RoadmapPhase,
  Score,
} from "./../types";

export const SAMPLE_CLIENT = "Gambit Fintech";

export const sampleTotalRisks = 17;

/** Closures itemised in samplePhases: 2 critical, 3 high, 3 medium, 1 low. */
export const sampleRisksClosed = 9;

export const sampleMetrics: Metric[] = [
  { id: "overall", label: "Overall readiness", value: "51", suffix: "/100" },
  { id: "open", label: "Open risks", value: "17" },
  { id: "critical", label: "Critical / high", value: "5", tone: "danger" },
  { id: "bus", label: "Lowest bus factor", value: "1" },
];

/**
 * One register, two views. Rows carrying `principalDays` also appear in the
 * priced view. `interestDaysPerMonth` is set only where the risk imposes a
 * recurring cost — a security or reliability gap is exposure, not drag, and
 * pricing it as a monthly charge would be inventing a number. The info row
 * has neither: it is tracked, not scheduled.
 */
/**
 * Eight dimensions, mean 51 — the overall readiness metric. Each score sits in
 * the band its worst open finding demands: a critical finding means Severe
 * (work starts this week), a high means Flagged, and a dimension with nothing
 * worse than a low finding can still be Healthy.
 */
export const sampleScores: Score[] = [
  { label: "Security", value: 29 },
  { label: "Change readiness", value: 33 },
  { label: "AI readiness", value: 41 },
  { label: "Reliability", value: 44 },
  { label: "Architecture health", value: 48 },
  { label: "Technical debt", value: 61 },
  { label: "Operational readiness", value: 70 },
  { label: "Scalability", value: 82 },
];

export const sampleRisks: Risk[] = [
  {
    id: "waf",
    severity: "critical",
    title: "No WAF in front of the public payments estate",
    meta: "Security · owner unassigned · open 94 days",
    dimension: "Security",
    principalDays: 10,
    interestDaysPerMonth: 0,
    costNote: "",
  },
  {
    id: "reconciliation",
    severity: "critical",
    title: "Ledger reconciliation understood by one engineer",
    meta: "Change readiness · bus factor 1 · no runbook",
    dimension: "Change readiness",
    principalDays: 15,
    interestDaysPerMonth: 6,
    costNote:
      "Pairing and a runbook, not a rewrite. The rules are sound; only their custody is fragile.",
  },
  {
    id: "topology",
    severity: "high",
    title: "Cloud topology has no current diagram of record",
    meta: "Architecture health · last updated 2024",
    dimension: "Architecture health",
    principalDays: 15,
    interestDaysPerMonth: 4,
    costNote:
      "The drag is paid by everyone onboarding, changing infrastructure, or answering an auditor.",
  },
  {
    id: "restore",
    severity: "high",
    title: "Restore from backup never rehearsed end to end",
    meta: "Reliability · RTO stated but untested",
    dimension: "Reliability",
    principalDays: 10,
    interestDaysPerMonth: 0,
    costNote: "",
  },
  {
    id: "data-access",
    severity: "high",
    title:
      "No one can say which customer records an internal tool is allowed to read",
    meta: "AI readiness · asked in discovery, unanswered after 3 weeks",
    dimension: "AI readiness",
    principalDays: 25,
    interestDaysPerMonth: 2,
    costNote:
      "Slowest payback on the register, and still worth scheduling — it is the gate on everything you want to do with this data next year.",
  },
  {
    id: "auth",
    severity: "medium",
    title: "Two auth mechanisms across four services",
    meta: "Technical debt · migration stalled mid-way",
    dimension: "Technical debt",
    principalDays: 30,
    interestDaysPerMonth: 5,
    costNote:
      "Half-finished migrations charge interest twice: every change is made in both paths, and neither is trusted.",
  },
  {
    id: "runbook-links",
    severity: "low",
    title: "Alert runbooks exist but are not linked from the alerts",
    meta: "Operational readiness · 6 of 9 paging alerts affected",
    dimension: "Operational readiness",
    principalDays: 2,
    interestDaysPerMonth: 1,
    costNote:
      "Cheapest item on the register and the fastest to pay for itself. The documentation already exists — on-call just cannot find it at 3am.",
  },
  {
    id: "runtime-eol",
    severity: "info",
    title: "Onboarding runtime reaches maintenance-only support in April 2027",
    meta: "Technical debt · tracked, no action required this cycle",
    dimension: "Technical debt",
    principalDays: 0,
    costNote: "",
    interestDaysPerMonth: 0,
  },
];

export const sampleProjection: ProjectionPoint[] = [
  { id: "today", label: "Today", score: 51 },
  { id: "m1", label: "Month 1", score: 63 },
  { id: "m3", label: "Month 3", score: 74 },
  { id: "m6", label: "Month 6", score: 83 },
];

export const samplePhases: RoadmapPhase[] = [
  {
    id: "phase-1",
    name: "Staunch the bleeding",
    window: "weeks 1–4",
    items: [
      {
        id: "p1-waf",
        title: "Deploy WAF and rate limiting on the payments estate",
        meta: "2 weeks · closes 1 critical",
      },
      {
        id: "p1-pair",
        title: "Pair a second engineer onto ledger reconciliation",
        meta: "3 weeks · bus factor 1 → 2 · closes 1 critical",
      },
      {
        id: "p1-owners",
        title: "Assign real owners to all 17 open risks",
        meta: "3 days · no engineering cost",
      },
    ],
  },
  {
    id: "phase-2",
    name: "Document, publish, and rehearse",
    window: "months 2–3",
    items: [
      {
        id: "p2-diagram",
        title: "Produce a diagram of record, generated from infrastructure",
        meta: "3 weeks · closes 1 high",
      },
      {
        id: "p2-restore",
        title: "Rehearse a full restore and publish the real RTO",
        meta: "2 weeks · closes 1 high",
      },
      {
        id: "p2-runbooks",
        title:
          "Runbooks for the four highest-traffic services, linked from alerts",
        meta: "4 weeks · closes 2 medium, 1 low",
      },
    ],
  },
  {
    id: "phase-3",
    name: "Pay down the interest on your tech debt",
    window: "months 4–6",
    items: [
      {
        id: "p3-auth",
        title: "Complete the stalled auth migration and retire the legacy path",
        meta: "6 weeks · closes 1 medium",
      },
      {
        id: "p3-adr",
        title: "Decision records, starting with decisions already made",
        meta: "2 weeks to establish",
      },
      {
        id: "p3-data",
        title: "Know what data you hold and who can see it",
        meta: "5 weeks · closes 1 high · unblocks AI readiness",
      },
    ],
  },
];
