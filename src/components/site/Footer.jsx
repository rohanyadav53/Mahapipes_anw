import React from "react";
import { useLang } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer
      data-testid="footer"
      className="bg-[#1C1917] text-stone-300 pt-20 pb-10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-6">
            <div className="flex items-baseline gap-3">
              <span className="font-display font-black text-3xl md:text-4xl tracking-tighter text-white">
                MAHANANDI
              </span>
              <span className="font-display font-bold text-sm tracking-[0.3em] text-stone-400 uppercase">
                Pipes
              </span>
            </div>
            <div className="mt-3 text-xs font-bold tracking-[0.3em] uppercase text-[#D97706]">
              {t.nav.since}
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-stone-300">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-stone-500 mb-5">
              {t.footer.sections}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#products"
                  data-testid="footer-nav-products"
                  className="hover:text-[#D97706] transition-colors"
                >
                  {t.nav.products}
                </a>
              </li>
              <li>
                <a
                  href="#heritage"
                  data-testid="footer-nav-heritage"
                  className="hover:text-[#D97706] transition-colors"
                >
                  {t.nav.heritage}
                </a>
              </li>
              <li>
                <a
                  href="#coverage"
                  data-testid="footer-nav-coverage"
                  className="hover:text-[#D97706] transition-colors"
                >
                  {t.nav.coverage}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  data-testid="footer-nav-contact"
                  className="hover:text-[#D97706] transition-colors"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-bold uppercase tracking-[0.3em] text-stone-500 mb-5">
              {t.nav.contact}
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+919767924848"
                  data-testid="footer-phone"
                  className="hover:text-[#D97706] transition-colors"
                >
                  +91 97679 24848
                </a>
              </li>
              <li>
                <a
                  href="mailto:mulgemahesh@gmail.com"
                  data-testid="footer-email"
                  className="hover:text-[#D97706] transition-colors break-all"
                >
                  mulgemahesh@gmail.com
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Mahanandi%20Pipes%20Tamalwadi%20Tuljapur%20Dharashiv%20Maharashtra"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-address"
                  className="text-stone-400 text-sm leading-relaxed hover:text-[#D97706] transition-colors block"
                >
                  Tamalwadi, Tal-Tuljapur,
                  <br />
                  Dist-Dharashiv, Maharashtra
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            © {year} Mahanandi Pipes. {t.footer.rights}
          </div>
          <div className="uppercase tracking-[0.3em]">
            Made in Maharashtra · {t.nav.since}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
