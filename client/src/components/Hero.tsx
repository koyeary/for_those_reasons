import { animated, useSpring } from "react-spring";

const Hero = () => {
  const heroSpring = useSpring({
    from: {
      opacity: 0,
      y: 12,
    },
    to: {
      opacity: 1,
      y: 0,
    },
    config: {
      tension: 120,
      friction: 20,
    },
  });

  const contentSpring = useSpring({
    from: {
      opacity: 0,
      y: 8,
    },
    to: {
      opacity: 1,
      y: 0,
    },
    delay: 150,
    config: {
      tension: 120,
      friction: 22,
    },
  });

  return (
    <section className="bg-[#0e0d0b] text-white pt-40 pb-14 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-end">
          <div>
            <animated.h1
              style={{
                opacity: heroSpring.opacity,
                transform: heroSpring.y.to((y) => `translateY(${y}px)`),
              }}
              className="text-5xl md:text-6xl lg:text-6xl font-semibold leading-[1.08] tracking-tight mb-8 max-w-6xl"
            >
              Accelerate your development,
              <br />
              outpace your risk.
            </animated.h1>

            <animated.div
              style={{
                opacity: contentSpring.opacity,
                transform: contentSpring.y.to((y) => `translateY(${y}px)`),
              }}
              className="max-w-2xl"
            >
              <p className="text-xl md:text-2xl text-white/65 max-w-4xl leading-tight mb-30">
                Fractional Software Architecture & Technical Due Diligence for
                seed to Series A startups.
              </p>
            </animated.div>

            <animated.div
              style={{
                opacity: contentSpring.opacity,
                transform: contentSpring.y.to((y) => `translateY(${y}px)`),
              }}
              className="mt-8 max-w-8xl items-center"
            >
              <p className="text-lg text-center text-white/65 leading-relaxed mb-4">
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
            </animated.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
