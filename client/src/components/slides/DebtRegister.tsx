import { useState } from "react";

type Severity = "info" | "low" | "medium" | "high" | "critical";
type Disposition = "Remediate" | "Contain" | "Accept";

const SEVERITY: Record<Severity, string> = {
  info: "#6DB3F2",
  low: "#7BC7A3",
  medium: "#E5C07B",
  high: "#E06C75",
  critical: "#F28FA3",
};

const GROUND = "#0e0d0b";
const INK = "#EDE7DE";
const MUTED = "#8A827A";
const RULE = "#241F1B";
const RAIL = "#5C554E";

interface DebtItem {
  id: string;
  component: string;
  category: string;
  severity: Severity;
  disposition: Disposition;
  /** because … when … then … */
  because: string;
  when: string;
  then: string;
  principalDays: number;
  interestDaysPerMonth: number;
  note?: string;
}

const ITEMS: DebtItem[] = [
  {
    id: "TD-04",
    component: "Payments Gateway",
    category: "Operational",
    severity: "medium",
    disposition: "Remediate",
    because: "alert thresholds are still tuned to 2023 transaction volumes",
    when: "traffic peaks at month end",
    then: "on-call is paged for conditions that resolve without intervention",
    principalDays: 3,
    interestDaysPerMonth: 3,
    note: "Cheapest item on the register and it pays for itself inside a month. Start here.",
  },
  {
    id: "TD-06",
    component: "Batch Reconciler",
    category: "Knowledge concentration",
    severity: "high",
    disposition: "Remediate",
    because: "one engineer holds the reconciliation rules and their exceptions",
    when: "they are unavailable during the month-end window",
    then: "breaks cannot be cleared without escalating to the vendor at day rate",
    principalDays: 10,
    interestDaysPerMonth: 6,
    note: "Documentation and deliberate pairing, not a rewrite. The rules are sound; only their custody is fragile.",
  },
  {
    id: "TD-01",
    component: "Ledger Core",
    category: "Coupling",
    severity: "critical",
    disposition: "Remediate",
    because: "every product change requires a schema change in Ledger Core",
    when: "two squads need to ship inside the same sprint",
    then: "releases are serialised and the second team waits on the first",
    principalDays: 40,
    interestDaysPerMonth: 14,
    note: "The largest single charge on the register. Constrains hiring as much as it constrains delivery — a third squad would add cost without adding throughput.",
  },
  {
    id: "TD-03",
    component: "Partner Portal",
    category: "Test coverage",
    severity: "medium",
    disposition: "Contain",
    because: "the portal has no integration tests against partner contracts",
    when: "a partner changes their payload",
    then: "the defect is found by the partner rather than by CI",
    principalDays: 20,
    interestDaysPerMonth: 5,
    note: "Contract tests on the three highest-volume partners recover most of the value for a quarter of the principal.",
  },
  {
    id: "TD-02",
    component: "Onboarding API",
    category: "Version currency",
    severity: "high",
    disposition: "Remediate",
    because: "the runtime leaves vendor support in March 2027",
    when: "the next assurance review is scheduled for Q2 2027",
    then: "an unsupported component must be evidenced as remediated or formally risk-accepted",
    principalDays: 18,
    interestDaysPerMonth: 2,
    note: "Payback is slow, but the date is not negotiable and the work needs a slot before it becomes urgent.",
  },
  {
    id: "TD-05",
    component: "Reporting Service",
    category: "Structural",
    severity: "low",
    disposition: "Accept",
    because:
      "reporting reads directly from the ledger replica rather than a published view",
    when: "a schema change ships",
    then: "two reports need manual verification before distribution",
    principalDays: 40,
    interestDaysPerMonth: 1,
    note: "Recommended for acceptance. Remediation costs more than three years of interest and the drag falls on one team, once a quarter. Revisit only if reporting becomes customer-facing.",
  },
];

const payback = (d: DebtItem) => d.principalDays / d.interestDaysPerMonth;

const SEVERITY_ORDER: Severity[] = [
  "info",
  "low",
  "medium",
  "high",
  "critical",
];

const totalPrincipal = ITEMS.reduce((n, d) => n + d.principalDays, 0);
const totalInterest = ITEMS.reduce((n, d) => n + d.interestDaysPerMonth, 0);

/** Log scale so a one-month payback and a forty-month payback share a rail. */
const railWidth = (months: number) =>
  `${Math.min(100, (Math.log(months + 1) / Math.log(49)) * 100)}%`;

export default function DebtRegister() {
  const [sort, setSort] = useState<"payback" | "severity">("payback");

  const rows = [...ITEMS].sort((a, b) =>
    sort === "payback"
      ? payback(a) - payback(b)
      : SEVERITY_ORDER.indexOf(b.severity) - SEVERITY_ORDER.indexOf(a.severity),
  );

  return (
    <>
      {/* Header */}
      <header className="mb-7">
        <p
          className="mt-3 max-w-2xl text-sm leading-relaxed"
          style={{ color: MUTED }}
        >
          Every item carries a principal — the one-off cost to clear it — and an
          interest charge you pay for as long as it stands. Ordering by payback
          period turns the register into a sequence rather than a wishlist.
        </p>
      </header>

      {/* Balance summary */}
      <div
        className="mb-7 flex flex-wrap gap-x-10 gap-y-4 border-y py-4"
        style={{ borderColor: RULE }}
      >
        <Figure label="Items on register" value={String(ITEMS.length)} />
        <Figure label="Total principal" value={`${totalPrincipal} dev-days`} />
        <Figure
          label="Interest, per month"
          value={`${totalInterest} dev-days`}
          sub="≈ 1.5 engineers, standing"
        />
        <Figure label="Recommended for acceptance" value="1 of 6" />
      </div>

      {/* Sort */}
      <div className="mb-4 flex items-center gap-3">
        <span
          className="text-xs uppercase"
          style={{ color: MUTED, letterSpacing: "0.14em" }}
        >
          Order by
        </span>
        {(["payback", "severity"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setSort(k)}
            aria-pressed={sort === k}
            className="dr-sort dr-anim rounded-sm px-2 py-1 text-xs capitalize"
            style={{
              color: sort === k ? GROUND : MUTED,
              background: sort === k ? INK : "transparent",
              transition: "background 150ms ease, color 150ms ease",
            }}
          >
            {k}
          </button>
        ))}
      </div>

      {/* Rows */}
      <ol className="space-y-px">
        {rows.map((d) => (
          <li
            key={d.id}
            className="grid gap-x-6 gap-y-4 border-t py-5 md:grid-cols-[minmax(0,1fr)_15rem]"
            style={{ borderColor: RULE }}
          >
            {/* Finding */}
            <div className="flex gap-4">
              <span
                aria-hidden
                className="mt-1 w-1 shrink-0 rounded-full"
                style={{ background: SEVERITY[d.severity] }}
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className="text-xs"
                    style={{ color: MUTED, letterSpacing: "0.1em" }}
                  >
                    {d.id}
                  </span>
                  <h3 className="text-base font-semibold">{d.component}</h3>
                  <span className="text-xs" style={{ color: MUTED }}>
                    {d.category}
                  </span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: SEVERITY[d.severity] }}
                  >
                    {d.severity}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed">
                  <Cue>Because</Cue> {d.because}, <Cue>when</Cue> {d.when},{" "}
                  <Cue>then</Cue> {d.then}.
                </p>

                {d.note && (
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: MUTED }}
                  >
                    {d.note}
                  </p>
                )}
              </div>
            </div>

            {/* Ledger */}
            <div className="pl-5 md:pl-0">
              <div className="flex justify-between text-sm">
                <span style={{ color: MUTED }}>Principal</span>
                <span>{d.principalDays} d</span>
              </div>
              <div className="mt-1 flex justify-between text-sm">
                <span style={{ color: MUTED }}>Interest</span>
                <span>{d.interestDaysPerMonth} d / mo</span>
              </div>

              <div className="mt-3">
                <div
                  className="h-px w-full"
                  style={{ background: RULE }}
                  aria-hidden
                >
                  <div
                    className="dr-anim h-px"
                    style={{
                      width: railWidth(payback(d)),
                      background: RAIL,
                      transition: "width 350ms ease",
                    }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span style={{ color: MUTED }}>Payback</span>
                  <span>
                    {payback(d) >= 24
                      ? "beyond horizon"
                      : `${payback(d).toFixed(1)} months`}
                  </span>
                </div>
              </div>

              <p
                className="mt-3 text-xs uppercase"
                style={{ color: MUTED, letterSpacing: "0.14em" }}
              >
                {d.disposition}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Method */}
      <footer
        className="mt-8 border-t pt-5 text-xs leading-relaxed"
        style={{ borderColor: RULE, color: MUTED }}
      >
        <p className="max-w-3xl">
          Drawn from repository history, five years of ticket data, the delivery
          board and structured interviews with eleven people. Interest is
          estimated from observed rework and incident hours, then confirmed with
          the teams who pay it — a quiet component is not necessarily a healthy
          one, and an absence of tickets says nothing about whether a system is
          understood.
        </p>
        <p className="mt-3">
          Sample report · Gambit Fintech is a composite client.
        </p>
      </footer>
    </>
  );
}

function Figure({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div>
      <p
        className="text-xs uppercase"
        style={{ color: MUTED, letterSpacing: "0.14em" }}
      >
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
      {sub && (
        <p className="text-xs" style={{ color: MUTED }}>
          {sub}
        </p>
      )}
    </div>
  );
}

function Cue({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="text-xs uppercase"
      style={{ color: MUTED, letterSpacing: "0.1em" }}
    >
      {children}
    </span>
  );
}
