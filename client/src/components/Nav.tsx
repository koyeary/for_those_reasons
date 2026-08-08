const Nav = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0e0d0b]/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 h-14 flex items-center justify-between">
        <span className="font-mono-data text-xs text-white/60 tracking-widest uppercase">
          Kat Yeary
        </span>
        <a
          href="#contact"
          className="font-mono-data text-xs tracking-wider uppercase px-4 py-2 border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors duration-150"
        >
          Book a Call
        </a>
      </div>
    </nav>
  );
};

export default Nav;
