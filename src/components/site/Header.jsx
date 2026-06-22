import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import { ChevronDown, Phone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const { t, lang, changeLang, languages } = useLang();
  const current = languages.find((l) => l.code === lang);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="main-header"
      className="sticky top-0 z-50 bg-[#F7F5F0]/85 backdrop-blur-xl border-b border-[#E7E5E4]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a
          href="#top"
          data-testid="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-baseline gap-3 group"
        >
          <span className="font-display font-black text-xl md:text-2xl tracking-tighter text-[#1A4D2E]">
            MAHANANDI
          </span>
          <span className="font-display font-bold text-xs md:text-sm tracking-[0.3em] text-[#57534E] uppercase">
            Pipes
          </span>
          <span className="hidden md:inline-block ml-2 text-[10px] font-bold tracking-[0.2em] text-[#D97706] uppercase border-l border-[#E7E5E4] pl-3">
            {t.nav.since}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          <button
            data-testid="nav-products"
            onClick={() => goTo("products")}
            className="text-sm font-medium text-[#1C1917] hover:text-[#1A4D2E] transition-colors"
          >
            {t.nav.products}
          </button>
          <button
            data-testid="nav-heritage"
            onClick={() => goTo("heritage")}
            className="text-sm font-medium text-[#1C1917] hover:text-[#1A4D2E] transition-colors"
          >
            {t.nav.heritage}
          </button>
          <button
            data-testid="nav-coverage"
            onClick={() => goTo("coverage")}
            className="text-sm font-medium text-[#1C1917] hover:text-[#1A4D2E] transition-colors"
          >
            {t.nav.coverage}
          </button>
          <button
            data-testid="nav-contact"
            onClick={() => goTo("contact")}
            className="text-sm font-medium text-[#1C1917] hover:text-[#1A4D2E] transition-colors"
          >
            {t.nav.contact}
          </button>
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger
              data-testid="lang-switcher"
              className="flex items-center gap-2 px-3 py-2 border border-[#D6D3D1] bg-white text-sm font-medium hover:border-[#1A4D2E] transition-colors"
            >
              <span className="font-bold">{current?.label}</span>
              <ChevronDown size={14} />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-none border-[#D6D3D1] min-w-[160px]"
            >
              {languages.map((l) => (
                <DropdownMenuItem
                  key={l.code}
                  data-testid={`lang-option-${l.code}`}
                  onClick={() => changeLang(l.code)}
                  className={`cursor-pointer rounded-none font-medium ${
                    l.code === lang ? "bg-[#1A4D2E] text-white focus:bg-[#143C24] focus:text-white" : ""
                  }`}
                >
                  {l.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <a
            href="tel:+919767924848"
            data-testid="header-phone-cta"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-[#1A4D2E] hover:bg-[#143C24] text-white text-sm font-bold uppercase tracking-wider transition-colors"
          >
            <Phone size={14} />
            <span>9767924848</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
