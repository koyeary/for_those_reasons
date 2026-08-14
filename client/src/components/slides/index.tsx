const Slides = ({ index }: Slides) => {
  const slides = [
    {
      title: "Architecture Due Diligence",
      description:
        "A clear picture of where risk is accumulating, where architecture is strong, and how choices you make today will shape tomorrow's growth. Sample data.",
    },
    {
      title: "Architecture Readiness Report",
      description:
        "In your executive summary, we score eight dimensions of architectural readiness. The full assessment goes deeper. You'll be able to identify constraints, risks, dependencies, and the decisions that matter most for your next stage of growth.",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center">
      <div key={i}>
        {/*     <p className="font-mono-data text-[12px] text-white/40 tracking-widest uppercase mb-4">
          {slides[index].title}
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
          {slides[index].title}
        </h2> */}
        <p className="text-white text-xl leading-relaxed mb-6">
          {slides[index].description}
        </p>
      </div>
    </div>
  );
};

export default Slides;
