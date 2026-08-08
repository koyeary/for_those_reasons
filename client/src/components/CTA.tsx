const CTA = () => {
  return (
    <section
      id="contact"
      className="py-28 px-6 lg:px-12 bg-[#0e0d0b] text-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-mono-data text-xs text-accent tracking-widest uppercase mb-8">
          Ready?
        </p>
        <h2 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight mb-10 max-w-3xl mx-auto">
          Make tech debt part of your development strategy, not the reason you
          have to rethink it.
        </h2>
        <a
          href="https://calendar.app.google/rQkmZqj1dHwjsJjF6"
          className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-medium text-base tracking-wide hover:bg-[#b86d08] transition-colors duration-150 group"
        >
          Book an introductory call
          <span className="group-hover:translate-x-1 transition-transform duration-150">
            →
          </span>
        </a>
        <p className="mt-6 text-white/35 font-mono-data text-xs tracking-wider">
          katyeary@gmail.com · Response within 1 business day
        </p>
      </div>
    </section>
  );
};

export default CTA;
