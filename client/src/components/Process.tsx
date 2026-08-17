const Process = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-4">
          How we work
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mb-14 leading-relaxed">
          We start by understanding where you are, identify the technical
          decisions that matter most, and help you build for what's next.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-border">
          {[
            {
              n: "01",
              title: "Understand",
              desc: "We learn your product, business, team, stack, and where you're headed so technical decisions are grounded in what's actually ahead.",
            },
            {
              n: "02",
              title: "Assess",
              desc: "We examine your architecture, infrastructure, integrations, data flows, security, observability, and technical boundaries.",
            },
            {
              n: "03",
              title: "Prioritize",
              desc: "We separate real risks from acceptable tradeoffs and identify the decisions that could become expensive to change later.",
            },
            {
              n: "04",
              title: "Plan",
              desc: "We turn our findings into a practical roadmap, balancing technical risk with the realities of your product, team, and pace.",
            },
            {
              n: "05",
              title: "Move Forward",
              desc: "We work through the decisions with your team and, when needed, stay involved as your fractional architecture partner.",
            },
          ].map((step) => (
            <div key={step.n} className="bg-[var(--card)] p-7">
              <p className="font-mono-data text-2xl font-medium text-[var(--accent)] mb-4 leading-none">
                {step.n}
              </p>

              <h3 className="font-semibold text-base mb-3 leading-snug">
                {step.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
