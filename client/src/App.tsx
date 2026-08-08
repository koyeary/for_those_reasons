import { useState, useEffect, useRef } from "react";

import About from "./components/About";
import Assessment from "./components/Assessment";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Problem from "./components/Problem";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Services from "./components/Services";

const scores = [
  { label: "Architecture Health", value: 92 },
  { label: "Scalability", value: 61 },
  { label: "Reliability", value: 78 },
  { label: "Security", value: 80 },
  { label: "Technical Debt", value: 52 },
  { label: "Operational Readiness", value: 74 },
  { label: "Change Readiness", value: 68 },
  { label: "AI Readiness", value: 88 },
];

const ScoreBar = ({
  label,
  value,
  animate,
}: {
  label: string;
  value: number;
  animate: boolean;
}) => {
  const color = value >= 80 ? "#34d399" : value >= 65 ? "#ca8a04" : "#be123c";
  return (
    <div className="py-4 ">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-md font-medium tracking-wide">{label}</span>
        <span className="font-mono-data text-lg font-medium" style={{ color }}>
          {value}%
        </span>
      </div>
      <div className="h-4 bg-black w-full overflow-hidden">
        <div
          className="h-full bar-fill"
          style={
            {
              "--target-width": `${value}%`,
              width: animate ? `${value}%` : "0%",
              backgroundColor: color,
              transition: animate ? "none" : undefined,
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
};

const useIntersectionObserver = (threshold = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
};

const App = () => {
  const { ref: scoresRef, visible: scoresVisible } =
    useIntersectionObserver(0.3);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--background)" }}
    >
      <Nav />

      <Hero />

      <Problem />

      <Services />

      <Assessment
        scoresRef={scoresRef}
        scoresVisible={scoresVisible}
        scores={scores}
        ScoreBar={ScoreBar}
      />

      <Process />

      <Pricing />

      <About />

      <CTA />

      <Footer />
    </div>
  );
};

export default App;
