const Services = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-background">
      <div className="grid md:grid-cols-3 gap-px bg-border">
        {[
          {
            title: "Architecture & Technical Risk Review",
            subtitle:
              "A focused assessment of your architecture and technical risk, so you know what needs attention—and what doesn't.",
            deliverables: [
              "Architecture & system analysis",
              "Security, scalability & reliability review",
              "Tenant isolation & authentication review",
              "Observability, testing & deployment review",
              "Prioritized technical roadmap",
            ],
            tag: "Start here",
          },
          {
            title: "Fractional Architect",
            subtitle:
              "Ongoing architectural leadership to help you keep moving while making the technical decisions that matter for what's next.",
            deliverables: [
              "Architecture strategy & planning",
              "System & design reviews",
              "Architecture decisions & tradeoffs",
              "Engineering team guidance",
              "Ongoing technical support",
            ],
            tag: "Ongoing",
          },
          {
            title: "Technical Due Diligence",
            subtitle:
              "An independent technical assessment for fundraising, acquisition, investment, or other high-stakes decisions.",
            deliverables: [
              "Comprehensive technical assessment",
              "Architecture & engineering risk analysis",
              "Technical debt & operational review",
              "Engineering process assessment",
              "Investor-ready executive summary",
            ],
            tag: "High stakes",
          },
        ].map((service) => (
          <div key={service.title} className="bg-card p-8 flex flex-col">
            <div className="flex items-start justify-between mb-5">
              <h3 className="text-xl font-semibold leading-snug">
                {service.title}
              </h3>

              <span className="font-mono-data text-[10px] tracking-wider text-[var(--accent)] uppercase border border-[var(--accent)]/30 px-2 py-1 ml-3 shrink-0">
                {service.tag}
              </span>
            </div>

            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-6">
              {service.subtitle}
            </p>

            <div className="mt-auto">
              <p className="font-mono-data text-[10px] tracking-widest uppercase text-[var(--muted-foreground)] mb-3">
                What you get
              </p>

              <ul className="space-y-2">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm">
                    <span className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <p className="text-md text-center text-muted-foreground mt-8 leading-relaxed">
        Need something different? Ask about custom assessments, architecture
        workshops, or technical advisory.
      </p>
    </section>
  );
};

export default Services;
