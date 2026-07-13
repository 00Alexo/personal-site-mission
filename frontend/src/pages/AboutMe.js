const AboutMe = () => {
  return (
    <div className="w-full max-w-3xl mx-auto px-5 py-20 text-white">
      <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-3">
        About
      </p>

      <h2 className="text-3xl md:text-4xl font-bold mb-6">Alex,</h2>

      <p className="text-white/70 leading-relaxed mb-4">
        Romania
      </p>

      <p className="text-white/70 leading-relaxed mb-10">
        UTCN ig?
      </p>

      <div className="flex flex-wrap gap-4">
        <a
          href="mailto:alexsuciultc200@gmail.com"
          className="px-5 py-2.5 rounded-full bg-[#ff6b35] hover:bg-[#ff824f] text-white text-sm font-semibold transition-colors"
        >
          Email me
        </a>

        <a
          href="https://github.com/00Alexo"
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 rounded-full border border-white/15 hover:border-[#ff6b35] hover:text-[#ff6b35] text-sm font-semibold transition-colors"
        >
          GitHub
        </a>
      </div>
    </div>
  );
};

export default AboutMe;