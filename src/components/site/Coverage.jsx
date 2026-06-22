import React from "react";
import { useLang } from "@/contexts/LanguageContext";

const Coverage = () => {
  const { t } = useLang();
  const states = t.coverage.states;
  // Duplicate the states for a seamless marquee loop
  const trackItems = [...states, ...states, ...states];

  return (
    <section
      id="coverage"
      data-testid="coverage-section"
      className="py-24 sm:py-32 bg-[#1A4D2E] text-white overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#D97706]" />
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
            {t.coverage.overline}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <h2
            data-testid="coverage-title"
            className="lg:col-span-7 font-display font-black text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tighter"
          >
            {t.coverage.title}
          </h2>
          <p className="lg:col-span-5 text-base md:text-lg text-stone-200 leading-relaxed">
            {t.coverage.subtitle}
          </p>
        </div>
      </div>

      <div
        className="mt-16 md:mt-20 relative w-full overflow-hidden"
        data-testid="coverage-marquee"
      >
        <div className="marquee-track flex whitespace-nowrap">
          {trackItems.map((state, i) => (
            <div
              key={`${state}-${i}`}
              className="flex items-center px-8 md:px-14"
            >
              <span className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-white/95">
                {state}
              </span>
              <span className="ml-8 md:ml-14 w-3 h-3 bg-[#D97706] rounded-full shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mt-16 grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 border-t border-white/15 pt-10">
        {states.map((state) => (
          <div
            key={`grid-${state}`}
            data-testid={`coverage-state-${state}`}
            className="border border-white/15 px-4 py-5 hover:border-[#D97706] hover:bg-white/5 transition-colors"
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#D97706] mb-2">
              State
            </div>
            <div className="font-display font-bold text-base md:text-lg leading-tight">
              {state}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Coverage;
