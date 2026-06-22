import React from "react";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/LanguageContext";
import { ArrowRight, Phone } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1716643863806-989dd76ae093?w=2000&q=85";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  },
});

const Hero = () => {
  const { t } = useLang();

  const goToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden bg-[#1C1917]"
    >
      <img
        data-testid="hero-image"
        src={HERO_IMAGE}
        alt="Industrial manufacturing"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/55 via-[#1C1917]/45 to-[#1C1917]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(26,77,46,0.55),_transparent_60%)]" />

      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 w-full pb-20 pt-32 md:pt-40">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp(0)}
          className="flex items-center gap-3 mb-8"
        >
          <span className="h-px w-12 bg-[#D97706]" />
          <span
            data-testid="hero-overline"
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]"
          >
            {t.hero.overline}
          </span>
        </motion.div>

        <motion.h1
          data-testid="hero-title"
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.1)}
          className="font-display font-black text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter max-w-5xl"
        >
          {t.hero.title_l1}
          <br />
          <span className="text-[#D97706]">{t.hero.title_l2}</span>
        </motion.h1>

        <motion.p
          data-testid="hero-subtitle"
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.25)}
          className="mt-8 max-w-2xl text-base sm:text-lg text-stone-200 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.35)}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-testid="hero-cta-products"
            onClick={goToProducts}
            className="group inline-flex items-center gap-3 px-7 py-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold uppercase tracking-widest transition-all hover:shadow-[6px_6px_0_0_#1A4D2E]"
          >
            {t.hero.cta_primary}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
          <a
            href="tel:+919767924848"
            data-testid="hero-cta-call"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-transparent border border-white/40 hover:border-white text-white text-sm font-bold uppercase tracking-widest transition-colors backdrop-blur-sm"
          >
            <Phone size={16} />
            {t.hero.cta_secondary}
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp(0.5)}
          className="mt-16 md:mt-20 grid grid-cols-3 max-w-3xl border-t border-white/20 pt-8"
        >
          <div data-testid="hero-stat-years">
            <div className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter">
              47<span className="text-[#D97706]">+</span>
            </div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-stone-300 mt-2">
              {t.hero.stat_years}
            </div>
          </div>
          <div data-testid="hero-stat-states">
            <div className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter">
              5
            </div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-stone-300 mt-2">
              {t.hero.stat_states}
            </div>
          </div>
          <div data-testid="hero-stat-lines">
            <div className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter">
              7
            </div>
            <div className="text-xs md:text-sm uppercase tracking-widest text-stone-300 mt-2">
              {t.hero.stat_lines}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
