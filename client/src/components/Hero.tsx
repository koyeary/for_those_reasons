const Hero = () => {
  return (
    <section className="bg-[#0e0d0b] text-white pt-40 pb-14 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-end">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-6xl font-semibold leading-[1.08] tracking-tight mb-8 max-w-6xl">
              Accelerate your development,
              <br />
              outpace your risk.
              {/* <span className="text-accent"> what you don't know </span> into
              what you <em className="italic text-accent">know</em> you don't
              know. */}
            </h1>
            <div className="max-w-2xl">
              <p className="text-xl md:text-2xl  text-white/65 max-w-4xl leading-tight mb-30">
                Fractional Software Architecture & Technical Due Diligence for
                seed to Series A startups.
              </p>
            </div>

            {/*             <p className="text-lg text-white/65 max-w-lg leading-relaxed mb-4">
              Find out if your technical roadmap assures that you can scale
              without spinning out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[var(--accent)] text-white font-medium text-sm tracking-wide hover:bg-[#b86d08] transition-colors duration-150"
              >
                Schedule a Call
              </a>
              <a
                href="#assessment"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-white/25 text-white/80 font-medium text-sm tracking-wide hover:border-white/50 hover:text-white transition-colors duration-150"
              >
                See a Sample Assessment
              </a>
            </div> */}
            <div className="mt-8 max-w-8xl items-center">
              <p className="text-lg text-center  text-white/65 leading-relaxed mb-4">
                Assess your technical roadmap.
              </p>
              <div className="flex flex-col gap-4 mx-auto">
                <a
                  href="#contact"
                  className="mx-auto inline-flex items-center justify-center px-7 py-3.5 bg-[var(--accent)] text-white font-medium text-sm tracking-wide hover:bg-[#b86d08] transition-colors duration-150 min-w-100"
                >
                  Schedule a Call
                </a>
                <a
                  href="#assessment"
                  className="min-w-100 inline-flex mx-auto items-center justify-center px-7 py-3.5 border border-white/25 text-white/80 font-medium text-sm tracking-wide hover:border-white/50 hover:text-white transition-colors duration-150"
                >
                  See a Sample Assessment
                </a>
              </div>
            </div>
          </div>

          {/* Social proof badge */}
          {/*   <div className="lg:w-72 xl:w-80 border border-white/10 bg-white/5 p-6 self-stretch flex flex-col justify-center">
            <p className="font-mono-data text-[10px] text-white/40 tracking-widest uppercase mb-4">
              Experience
            </p>
            <p className="text-sm text-white/75 leading-relaxed">
              Architecture experience across enterprise software, distributed
              systems, cloud platforms, integrations, AI, and regulated
              industries.
            </p>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="font-mono-data text-[10px] text-white/30 tracking-widest">
                CLIENT LOGOS COMING SOON
              </p>
              <div className="mt-3 flex gap-2.5">
                {[64, 88, 72, 80].map((w, i) => (
                  <div
                    key={i}
                    className="h-6 bg-white/8 rounded-sm"
                    style={{ width: w }}
                  />
                ))}
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
