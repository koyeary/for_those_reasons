const Assessment = ({ scoresRef, scoresVisible, scores, ScoreBar }) => {
  return (
    <section
      id="assessment"
      className="py-24 px-6 lg:px-12 bg-[#0e0d0b] text-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono-data text-[12px] text-white/40 tracking-widest uppercase mb-4">
              Architecture Due Diligence
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Architecture Readiness Report
            </h2>
            <p className="text-white text-base text-xl leading-relaxed mb-6">
              A clear picture of where risk is accumulating, where architecture
              is strong, and how choices you make today will shape tomorrow's
              growth.
            </p>
            <p className="text-md text-white/50 leading-relaxed mt-5 max-w-xl">
              In your executive summary, we score eight dimensions of
              architectural readiness. The full assessment goes deeper. You'll
              be able to identify constraints, risks, dependencies, and the
              decisions that matter most for your next stage of growth.
            </p>

            {/*      <div className="border border-white/10 bg-white/5 p-5 mt-12">
              <p className="font-mono-data text-[14px] text-white tracking-widest uppercase mb-3">
                AI-assisted. Human-directed.
              </p>

              <p className="text-md text-white/75 leading-relaxed">
                <strong className="text-white/90 font-medium">
                  AI accelerates analysis. Experience guides decisions.
                </strong>{" "}
                <br />
                We use AI to examine systems at speed—but architectural
                decisions require context, judgment, and an understanding of
                what can safely change now versus what needs to be protected.
              </p>
                <div className="border border-white/10 bg-white/5 p-5 mt-20">
              <p className="font-mono-data text-[14px] text-white tracking-widest uppercase mb-3">
                We use AI too
              </p>
              <p className="text-md text-white/75 leading-relaxed">
                <strong className="text-white/90 font-medium">
                  AI accelerates analysis. Experience guides decisions.
                </strong>{" "}
                <br /> We face the same challenges as any founder or engineering
                lead. That's how balancing speed and risk became the basis of
                our business.
              </p>
            </div> 
            </div> */}
          </div>
          {/* Score bars */}
          <div ref={scoresRef} className=" bg-white/5 p-8">
            <p className="font-mono-data text-[12px] text-white/40 tracking-widest uppercase mb-2">
              Sample Architecture Readiness Report
            </p>
            <p className="text-xl font-semibold mb-6">
              Gambit Fintech — Risk Assessment
            </p>
            {scores.map((s) => (
              <ScoreBar
                key={s.label}
                label={s.label}
                value={s.value}
                animate={scoresVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assessment;
