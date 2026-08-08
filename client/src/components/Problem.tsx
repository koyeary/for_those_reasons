const Problem = () => {
  return (
    <section className="py-24 px-6 lg:px-12 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[400px_1fr] gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl w-100 font-semibold leading-[1.1] tracking-tight mb-4">
              AI makes the same mistakes startups have been making for years, it
              just does it faster.
            </h2>
            {/*             <p className="text-lg text-muted-foreground  mb-5 leading-tight">
              AI has the power to speed up your growth by orders of magnitude,
              but as speed compounds, so does risk.
            </p> */}
          </div>
          <div className="my-auto max-w-2xl">
            <div className="align-middle grid sm:grid-cols-2 gap-x-10 gap-y-0">
              {[
                "Microservices before product-market fit",
                "Wrong authentication strategy",
                "Poor multi-tenant design",
                "Vendor lock-in",
                "Architecture that can't evolve",
                "Scaling without observability",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 py-4 border-b border-[var(--border)]"
                >
                  <span className="text-[#c0392b] mt-0.5 text-base leading-none">
                    ✕
                  </span>
                  <span className="text-[16px] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
