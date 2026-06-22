import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Mahanandi Pipes, Gut No. 386 Plot 7,8,9, behind Saraswati Mangal Karyalaya, Tamalwadi, Tuljapur, Dharashiv, Maharashtra"
  );

const Contact = () => {
  const { t } = useLang();

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-24 sm:py-32 bg-[#F7F5F0]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-[#D97706]" />
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
            {t.contact.overline}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-end">
          <h2
            data-testid="contact-title"
            className="lg:col-span-7 font-display font-black text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tighter text-[#1C1917]"
          >
            {t.contact.title}
          </h2>
          <p className="lg:col-span-5 text-base md:text-lg text-stone-700 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E7E5E4] bg-white">
          <a
            href="tel:+919767924848"
            data-testid="contact-phone-card"
            className="group p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#E7E5E4] hover:bg-[#1A4D2E] hover:text-white transition-colors flex flex-col"
          >
            <Phone
              size={28}
              strokeWidth={1.5}
              className="text-[#1A4D2E] group-hover:text-[#D97706] transition-colors"
            />
            <div className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-stone-500 group-hover:text-stone-300">
              {t.contact.phone_label}
            </div>
            <div className="mt-2 font-display font-bold text-2xl md:text-3xl tracking-tight">
              +91 97679 24848
            </div>
            <div className="mt-auto pt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
              {t.contact.cta}
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </a>

          <a
            href="mailto:mulgemahesh@gmail.com"
            data-testid="contact-email-card"
            className="group p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#E7E5E4] hover:bg-[#1A4D2E] hover:text-white transition-colors flex flex-col"
          >
            <Mail
              size={28}
              strokeWidth={1.5}
              className="text-[#1A4D2E] group-hover:text-[#D97706] transition-colors"
            />
            <div className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-stone-500 group-hover:text-stone-300">
              {t.contact.email_label}
            </div>
            <div className="mt-2 font-display font-bold text-xl md:text-2xl tracking-tight break-all">
              mulgemahesh@gmail.com
            </div>
            <div className="mt-auto pt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
              Send Mail
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </a>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="contact-address-card"
            className="group p-8 md:p-10 hover:bg-[#1A4D2E] hover:text-white transition-colors flex flex-col"
          >
            <MapPin
              size={28}
              strokeWidth={1.5}
              className="text-[#1A4D2E] group-hover:text-[#D97706] transition-colors"
            />
            <div className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-stone-500 group-hover:text-stone-300">
              {t.contact.address_label}
            </div>
            <div className="mt-2 text-sm md:text-base leading-relaxed">
              Gut No. 386, Plot No. 7,8,9,
              <br />
              behind Saraswati Mangal Karyalaya,
              <br />
              Tamalwadi, Tal-Tuljapur,
              <br />
              Dist-Dharashiv, Maharashtra
            </div>
            <div className="mt-auto pt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
              Open in Maps
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
