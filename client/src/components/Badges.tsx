const Badges = () => {
  return (
    <div className="lg:w-72 xl:w-80 border border-white/10 bg-white/5 p-6 self-stretch flex flex-col justify-center">
      <p className="font-mono-data text-[10px] text-white/40 tracking-widest uppercase mb-4">
        Experience
      </p>
      <p className="text-sm text-white/75 leading-relaxed">
        Architecture experience across enterprise software, distributed systems,
        cloud platforms, integrations, AI, and regulated industries.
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
    </div>
  );
};

export default Badges;
