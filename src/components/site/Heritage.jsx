import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import { MapPin } from "lucide-react";

const HERITAGE_VIDEO =
  "https://customer-assets.emergentagent.com/job_3e039678-5c4f-4502-aae0-b06f2d5063e5/artifacts/sswoexp7_80986a3e-4d28-49fc-994a-ff0f65a6d3e0.MP4";

const Heritage = () => {
  const { t } = useLang();

  return (
    <section
      id="heritage"
      data-testid="heritage-section"
      className="py-24 sm:py-32 bg-[#EFECE5]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#D97706]" />
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
                {t.heritage.overline}
              </span>
            </div>

            <h2
              data-testid="heritage-title"
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tighter text-[#1C1917]"
            >
              {t.heritage.title}
            </h2>

            <div className="mt-8 max-w-xl space-y-6 text-base md:text-lg text-stone-700 leading-relaxed">
              <p>{t.heritage.p1}</p>
              <p>{t.heritage.p2}</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Mahanandi%20Pipes%20Tamalwadi%20Tuljapur%20Dharashiv%20Maharashtra"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 block border-l-2 border-[#1A4D2E] pl-6 max-w-xl group hover:border-[#D97706] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1A4D2E] group-hover:text-[#D97706] mb-3 transition-colors">
                <MapPin size={14} />
                {t.heritage.location_label}
              </div>
              <p className="text-sm md:text-base text-stone-800 leading-relaxed group-hover:text-[#1C1917]">
                {t.heritage.location_value}
              </p>
              <div className="mt-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#D97706] opacity-0 group-hover:opacity-100 transition-opacity">
                Open in Google Maps →
              </div>
            </a>

            <div className="mt-12 inline-flex items-end gap-4 border-t border-[#D6D3D1] pt-6">
              <span className="font-display font-black text-7xl md:text-8xl tracking-tighter text-[#1A4D2E] leading-none">
                1978
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-stone-600 pb-3">
                — Founded
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-[#1C1917] bg-[#1C1917]">
              <video
                data-testid="heritage-video"
                className="w-full aspect-[3/4] object-cover"
                src={HERITAGE_VIDEO}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Mahanandi Pipes factory floor"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1C1917] to-transparent">
                <div className="font-display font-bold text-white text-sm uppercase tracking-[0.2em]">
                  Tamalwadi Factory
                </div>
                <div className="text-xs text-stone-300 mt-1">
                  Maharashtra, India
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
