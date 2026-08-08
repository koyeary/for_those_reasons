const Process = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight mb-4">
          Our process
        </h2>

        <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mb-14 leading-relaxed">
          A structured assessment of your architecture, from existing systems to
          technical debt, flagging gaps and turning unknowns into knowns.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--border)]">
          {[
            {
              n: "01",
              title: "Discovery Call",
              desc: "30 minutes to understand your product, stack, stage, team, and the questions that matter most.",
            },
            {
              n: "02",
              title: "Architecture Review",
              desc: "We examine your systems, infrastructure, integrations, data flows, technical decisions, and architectural boundaries.",
            },
            {
              n: "03",
              title: "Risk Analysis",
              desc: "We identify architectural strengths, constraints, dependencies, technical debt, and risks that could become expensive to change.",
            },
            {
              n: "04",
              title: "Full Assessment",
              desc: "A detailed architecture assessment that evaluates readiness, presents findings, evidence, and our recommendations.",
            },
            {
              n: "05",
              title: "Working Session",
              desc: "Walk through the assessment as a team, answer questions, and turn our findings into a practical path forward.",
            },
          ].map((step) => (
            <div key={step.n} className="bg-[var(--card)] p-7">
              <p className="font-mono-data text-2xl font-medium text-[var(--accent)] mb-4 leading-none">
                {step.n}
              </p>

              <h3 className="font-semibold text-base mb-3 leading-snug">
                {step.title}
              </h3>

              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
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
