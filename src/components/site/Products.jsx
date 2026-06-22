import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import {
  Droplets,
  Cylinder,
  CloudRain,
  Sprout,
  CircleDashed,
  Hexagon,
  ArrowUpRight,
  Waves,
} from "lucide-react";

const ICONS = {
  drip: Droplets,
  pepsi: Waves,
  pvc: Cylinder,
  rain: CloudRain,
  sprinkler: Sprout,
  hdpe: CircleDashed,
  granules: Hexagon,
};

const IMAGES = {
  drip: "/products/drip-pipe.jpg",
  pepsi:
    "https://customer-assets.emergentagent.com/job_mahanandi-pipes/artifacts/3ao0oybk_pepsi%20drip%20main%20.jpg",
  pvc: "https://customer-assets.emergentagent.com/job_mahanandi-pipes/artifacts/jmict1hv_PVC%20pipes%20.jpeg",
  rain: "/products/rain-pipe.jpg",
  sprinkler:
    "https://customer-assets.emergentagent.com/job_mahanandi-pipes/artifacts/lm55kpk2_Screenshot%202026-06-20%20at%201.09.48%E2%80%AFAM.png",
  hdpe: "https://customer-assets.emergentagent.com/job_mahanandi-pipes/artifacts/3cpvt3n5_HDPE%20coil.jpeg",
  granules:
    "https://customer-assets.emergentagent.com/job_mahanandi-pipes/artifacts/j0kubsrz_LD%20and%20LLDPE%20granules.jpeg",
};

const ITEM_KEYS = ["drip", "pepsi", "pvc", "rain", "sprinkler", "hdpe", "granules"];

const Products = () => {
  const { t } = useLang();

  return (
    <section
      id="products"
      data-testid="products-section"
      className="relative py-24 sm:py-32 bg-[#F7F5F0] overflow-hidden"
    >
      {/* soft background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(#1A4D2E 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-[#D97706]/10 blur-3xl"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#D97706]" />
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
            {t.products.overline}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tighter text-[#1C1917]">
            {t.products.title}
          </h2>
          <p className="text-base md:text-lg text-stone-700 leading-relaxed lg:pl-8">
            {t.products.subtitle}
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          data-testid="products-grid"
        >
          {ITEM_KEYS.map((key, idx) => {
            const Icon = ICONS[key];
            const item = t.products.items[key];
            const img = IMAGES[key];

            return (
              <div
                key={key}
                data-testid={`product-card-${key}`}
                className="group relative flex flex-col bg-white border border-[#E7E5E4] transition-all duration-500 hover:border-[#1A4D2E] hover:shadow-[12px_12px_0_0_#1C1917] hover:-translate-x-1 hover:-translate-y-1"
                style={{ perspective: "1200px" }}
              >
                {/* Image stage — isolation creates a clean blend context */}
                <div
                  className="relative w-full aspect-square overflow-hidden isolate bg-white"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* spotlight behind product */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,_rgba(26,77,46,0.10),_rgba(247,245,240,0)_65%)]"
                  />
                  {/* floor shadow plate */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 bottom-[18%] -translate-x-1/2 w-[58%] h-3 rounded-[50%] bg-black/25 blur-md transition-all duration-500 group-hover:w-[72%] group-hover:blur-lg group-hover:bg-black/35"
                  />

                  <img
                    data-testid={`product-image-${key}`}
                    src={img}
                    alt={item.name}
                    loading="lazy"
                    className="relative z-10 w-full h-full object-contain p-5 md:p-7 transition-transform duration-700 ease-out [filter:drop-shadow(0_22px_18px_rgba(0,0,0,0.28))_contrast(1.05)_saturate(1.05)] group-hover:[transform:rotateX(6deg)_rotateY(-6deg)_translateZ(30px)_scale(1.04)]"
                    style={{ transformStyle: "preserve-3d" }}
                  />

                  {/* Top-left icon badge */}
                  <div className="absolute top-4 left-4 z-20 w-11 h-11 flex items-center justify-center bg-[#1A4D2E] text-white border border-[#1A4D2E] transition-colors group-hover:bg-[#D97706] group-hover:border-[#D97706]">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>

                  {/* Top-right number */}
                  <span className="absolute top-3 right-4 z-20 font-display font-black text-3xl md:text-4xl text-[#1C1917]/10 tracking-tighter group-hover:text-[#1A4D2E]/20 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7 md:p-9 flex flex-col flex-1 border-t border-[#E7E5E4]">
                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-[#1C1917] mb-3 leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm md:text-base text-stone-600 leading-relaxed mb-7 flex-1">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-dashed border-[#E7E5E4]">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A4D2E] group-hover:text-[#D97706] transition-colors">
                      <span>Mahanandi</span>
                    </div>
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.75}
                      className="text-[#1A4D2E] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#D97706]"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
