const Pricing = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-muted">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-3">
          Straightforward pricing
        </h2>
        <p className="text-muted-foreground mb-12 max-w-lg">
          Start with a focused assessment, or bring in fractional architecture
          support as your team grows. Bespoke engagements are scoped separately.
        </p>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {[
            {
              title: "Architecture & Technical Risk Review",
              price: "$3,500",
              unit: "flat rate",
              detail: "10 business days",
              features: [
                "Architecture & technical risk assessment",
                "Scalability, security & reliability review",
                "Multi-tenant & authentication review",
                "Observability, testing & deployment review",
                "Technical debt & change-readiness analysis",
                "Prioritized action plan",
                "1 working session",
              ],
              cta: "Schedule a call",
              highlight: false,
            },
            {
              title: "Fractional Architect",
              price: "From $6,000",
              unit: "per month",
              detail: "Month-to-month",
              features: [
                "Weekly architecture strategy",
                "System & design reviews",
                "Architecture decisions & technical guidance",
                "Engineering team mentoring",
                "Technical roadmap & planning",
                "Security, QA & observability guidance",
                "Async architecture support",
              ],
              cta: "Talk to an Architect",
              highlight: true,
            },
            {
              title: "Technical Due Diligence",
              price: "From $7,500",
              unit: "per engagement",
              detail: "2–3 weeks",
              features: [
                "Comprehensive technical assessment",
                "Architecture, security & scalability analysis",
                "Technical debt & operational risk analysis",
                "Team & engineering process assessment",
                "Risk register with prioritized findings",
                "Investor-ready executive summary",
                "2 working sessions",
              ],
              cta: "Schedule a call",
              highlight: false,
            },
          ].map((tier) => (
            <div
              key={tier.title}
              className="p-8 flex flex-col relative"
              style={{
                backgroundColor: tier.highlight ? "#0e0d0b" : "var(--card)",
                color: tier.highlight ? "white" : undefined,
              }}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)]" />
              )}

              <p
                className="font-mono-data text-[10px] tracking-widest uppercase mb-4"
                style={{
                  color: tier.highlight
                    ? "rgba(255,255,255,0.4)"
                    : "var(--muted-foreground)",
                }}
              >
                {tier.detail}
              </p>

              <h3 className="text-base font-semibold mb-5 leading-snug">
                {tier.title}
              </h3>

              <div className="mb-6">
                <span
                  className="text-3xl font-semibold"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  {tier.price}
                </span>
                <span
                  className="text-sm ml-2"
                  style={{
                    color: tier.highlight
                      ? "rgba(255,255,255,0.5)"
                      : "var(--muted-foreground)",
                  }}
                >
                  {tier.unit}
                </span>
              </div>

              <ul className="space-y-2.5 mb-8">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2.5 text-sm"
                    style={{
                      color: tier.highlight
                        ? "rgba(255,255,255,0.75)"
                        : undefined,
                    }}
                  >
                    <span className="text-[var(--accent)] text-base leading-none">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-auto block text-center py-3 text-sm font-medium tracking-wide transition-colors duration-150"
                style={
                  tier.highlight
                    ? { backgroundColor: "var(--accent)", color: "white" }
                    : {
                        border: "1px solid var(--border)",
                        color: "var(--foreground)",
                      }
                }
                onMouseEnter={(e) => {
                  if (!tier.highlight) {
                    (e.currentTarget as HTMLElement).style.backgroundColor =
                      "var(--muted)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!tier.highlight) {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "";
                  }
                }}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
