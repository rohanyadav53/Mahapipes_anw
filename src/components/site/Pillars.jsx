import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Factory, Truck, ShieldCheck } from "lucide-react";

// Strong industrial photos for each pillar
const PILLAR_IMAGES = {
  manufacture:
    "https://images.unsplash.com/photo-1716643863806-989dd76ae093?w=1200&q=80",
  logistics:
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80",
  trust:
    "https://images.pexels.com/photos/36251664/pexels-photo-36251664.jpeg?w=1200",
};

const PILLAR_TEXT = {
  en: {
    overline: "The Reason We Stand Out",
    title: "Four decades of craft. Engineered for the field.",
    items: [
      {
        k: "manufacture",
        title: "Built In-House",
        desc:
          "Pipes, coils and granules engineered at our Tamalwadi unit — no outsourcing, no compromise.",
      },
      {
        k: "logistics",
        title: "Five-State Reach",
        desc:
          "A trusted distribution network across Maharashtra, Karnataka, Telangana, Andhra & Tamil Nadu.",
      },
      {
        k: "trust",
        title: "Quality You Can Stand On",
        desc:
          "Every product is field-tested for Indian agricultural conditions. Built to last seasons, not weeks.",
      },
    ],
  },
  hi: {
    overline: "हमारी अलग पहचान का कारण",
    title: "चार दशकों का अनुभव। खेत के लिए तैयार।",
    items: [
      { k: "manufacture", title: "स्वयं निर्मित", desc: "तमलवाडी इकाई में पाइप, कॉइल और ग्रेन्यूल्स — कोई आउटसोर्सिंग नहीं।" },
      { k: "logistics", title: "पाँच राज्यों में पहुँच", desc: "महाराष्ट्र, कर्नाटक, तेलंगाना, आंध्र और तमिळनाडू में भरोसेमंद नेटवर्क।" },
      { k: "trust", title: "टिकाऊ गुणवत्ता", desc: "हर उत्पाद भारतीय कृषि के लिए परीक्षित। मौसम दर मौसम चलने वाला।" },
    ],
  },
  mr: {
    overline: "आम्ही वेगळे का आहोत",
    title: "चार दशकांचा अनुभव. शेतासाठी सज्ज.",
    items: [
      { k: "manufacture", title: "स्वतःचे उत्पादन", desc: "तमलवाडी युनिटमध्ये पाईप, कॉइल आणि ग्रॅन्युल्स — आउटसोर्सिंग नाही." },
      { k: "logistics", title: "पाच राज्यांत पोहोच", desc: "महाराष्ट्र, कर्नाटक, तेलंगणा, आंध्र व तमिळनाडूमध्ये विश्वासार्ह नेटवर्क." },
      { k: "trust", title: "विश्वासार्ह गुणवत्ता", desc: "प्रत्येक उत्पादन भारतीय शेतीसाठी तपासलेले. हंगाम भर टिकणारे." },
    ],
  },
  kn: {
    overline: "ನಾವು ವಿಶಿಷ್ಟರಾಗಲು ಕಾರಣ",
    title: "ನಾಲ್ಕು ದಶಕದ ಅನುಭವ. ಹೊಲಕ್ಕಾಗಿ ರೂಪಿಸಿದ್ದು.",
    items: [
      { k: "manufacture", title: "ಸ್ವಂತ ತಯಾರಿಕೆ", desc: "ತಮಲ್ವಾಡಿಯಲ್ಲಿ ಪೈಪ್, ಕಾಯಿಲ್, ಕಣಗಳು — ಯಾವುದೇ ಹೊರಗುತ್ತಿಗೆ ಇಲ್ಲ." },
      { k: "logistics", title: "ಐದು ರಾಜ್ಯ ತಲುಪು", desc: "ಮಹಾರಾಷ್ಟ್ರ, ಕರ್ನಾಟಕ, ತೆಲಂಗಾಣ, ಆಂಧ್ರ ಮತ್ತು ತಮಿಳುನಾಡಿನಲ್ಲಿ ನಂಬಿಕಸ್ಥ ಜಾಲ." },
      { k: "trust", title: "ನಂಬಬಹುದಾದ ಗುಣಮಟ್ಟ", desc: "ಪ್ರತಿ ಉತ್ಪನ್ನ ಭಾರತೀಯ ಹೊಲಗಳಿಗಾಗಿ ಪರೀಕ್ಷಿಸಲ್ಪಟ್ಟಿದೆ. ಋತುಗಳವರೆಗೆ ಬಾಳಿಕೆ." },
    ],
  },
  te: {
    overline: "మేము ప్రత్యేకంగా ఎందుకు నిలబడతాం",
    title: "నాలుగు దశాబ్దాల అనుభవం. పొలాల కోసం రూపొందించబడింది.",
    items: [
      { k: "manufacture", title: "స్వంత తయారీ", desc: "తమల్వాడి యూనిట్‌లో పైపులు, కాయిల్స్, గ్రాన్యూల్స్ — ఔట్‌సోర్సింగ్ లేదు." },
      { k: "logistics", title: "ఐదు రాష్ట్రాల పరిధి", desc: "మహారాష్ట్ర, కర్ణాటక, తెలంగాణ, ఆంధ్ర, తమిళనాడులో నమ్మదగిన నెట్‌వర్క్." },
      { k: "trust", title: "నాణ్యత మీద నమ్మకం", desc: "ప్రతి ఉత్పత్తి భారతీయ వ్యవసాయం కోసం పరీక్షించబడింది. సీజన్లకు సరిపోతుంది." },
    ],
  },
  ta: {
    overline: "நாங்கள் தனித்து நிற்பதற்கான காரணம்",
    title: "நான்கு தசாப்தங்களின் கைவினை. வயலுக்காக வடிவமைக்கப்பட்டது.",
    items: [
      { k: "manufacture", title: "சொந்த உற்பத்தி", desc: "தமல்வாடி பிரிவில் குழாய்கள், கயில்கள், கிரானூல்கள் — வெளி உற்பத்தி இல்லை." },
      { k: "logistics", title: "ஐந்து மாநில அளவு", desc: "மகாராஷ்டிரா, கர்நாடகா, தெலுங்கானா, ஆந்திரம், தமிழ்நாட்டில் நம்பகமான வலையமைப்பு." },
      { k: "trust", title: "நம்பகமான தரம்", desc: "ஒவ்வொரு தயாரிப்பும் இந்திய வயலுக்காக சோதிக்கப்பட்டுள்ளது. பல பருவங்களுக்கு நிலைக்கும்." },
    ],
  },
};

const ICONS = {
  manufacture: Factory,
  logistics: Truck,
  trust: ShieldCheck,
};

const Pillars = () => {
  const { lang } = useLang();
  const data = PILLAR_TEXT[lang] || PILLAR_TEXT.en;

  return (
    <section
      data-testid="pillars-section"
      className="relative bg-[#1C1917] text-white py-24 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px)",
          backgroundSize: "80px 100%",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#1A4D2E]/40 blur-3xl"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-12 bg-[#D97706]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
                {data.overline}
              </span>
            </div>
            <h2
              data-testid="pillars-title"
              className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tighter"
            >
              The Reason Why We{" "}
              <span className="text-[#D97706] italic">&lsquo;Stand Out&rsquo;</span>?
            </h2>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-stone-300 leading-relaxed">
              {data.title}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {data.items.map((item, i) => {
            const Icon = ICONS[item.k];
            const img = PILLAR_IMAGES[item.k];
            return (
              <div
                key={item.k}
                data-testid={`pillar-${item.k}`}
                className="group relative bg-stone-900/40 border border-white/10 overflow-hidden transition-all duration-500 hover:border-[#D97706] hover:-translate-y-1"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <img
                    data-testid={`pillar-image-${item.k}`}
                    src={img}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
                  <div className="absolute top-4 left-4 w-12 h-12 flex items-center justify-center bg-[#D97706] text-white">
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="absolute top-4 right-5 font-display font-black text-3xl text-white/60 tracking-tighter">
                    0{i + 1}
                  </span>
                </div>
                <div className="p-7 md:p-8">
                  <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-stone-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
