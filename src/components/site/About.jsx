import React from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Award, Microscope, Wrench, Leaf, Users, CheckCircle2 } from "lucide-react";

// Hero image for the about / trust section
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1738598665698-7fd7af4b5e0c?w=1600&q=85";

const ABOUT_TEXT = {
  en: {
    overline: "About Mahanandi",
    title: "Why Indian farmers and dealers trust us with their fields.",
    intro:
      "Since 1978, Mahanandi Pipes has stood for one thing: honest, hard-working products that survive the punishment of Indian agriculture. We don't sell promises — we sell pipes our customers have re-ordered for two generations.",
    quality_label: "What goes into every meter",
    items: [
      { icon: "award", title: "ISI-Grade Materials", desc: "Only certified-grade LDPE, LLDPE and PVC compounds enter our extruders." },
      { icon: "microscope", title: "In-House Lab Testing", desc: "Every batch is tested for wall thickness, pressure rating and UV resistance." },
      { icon: "wrench", title: "Precision Extrusion", desc: "Calibrated machinery producing uniform-bore pipes with zero ovality." },
      { icon: "leaf", title: "UV-Stabilised", desc: "Built to handle the Indian sun — season after season, year after year." },
      { icon: "users", title: "Dealer-First Pricing", desc: "Direct-from-factory rates that keep your margins healthy and farmers loyal." },
      { icon: "check", title: "Bulk Logistics", desc: "Truckload deliveries across five states — on schedule, every time." },
    ],
    cta_title: "Talk to the people who actually make your pipes.",
    cta_desc:
      "No call centres. No middlemen. Speak directly with the Mulge family in Tamalwadi.",
    cta_button: "Call 97679 24848",
  },
  hi: {
    overline: "महानंदी के बारे में",
    title: "भारतीय किसान और डीलर हम पर क्यों भरोसा करते हैं।",
    intro:
      "1978 से, महानंदी पाइप्स का एक ही उद्देश्य रहा है — ईमानदार, मजबूत उत्पाद जो भारतीय कृषि की कठोरता में टिके रहें। दो पीढ़ियों से हमारे ग्राहक हमसे फिर-फिर खरीदते आ रहे हैं।",
    quality_label: "हर मीटर में जो शामिल है",
    items: [
      { icon: "award", title: "आईएसआई-ग्रेड सामग्री", desc: "केवल प्रमाणित एलडीपीई, एलएलडीपीई और पीवीसी कंपाउंड का उपयोग।" },
      { icon: "microscope", title: "इन-हाउस लैब परीक्षण", desc: "हर बैच की दीवार मोटाई, प्रेशर रेटिंग और यूवी प्रतिरोध का परीक्षण।" },
      { icon: "wrench", title: "सटीक एक्सट्रूज़न", desc: "एकसमान बोर वाले पाइप, बिना ओवालिटी के।" },
      { icon: "leaf", title: "यूवी-स्थिर", desc: "भारतीय सूरज के लिए तैयार — हर मौसम, हर साल।" },
      { icon: "users", title: "डीलर-प्रथम मूल्य", desc: "सीधे फैक्ट्री से दाम — आपके मार्जिन सुरक्षित।" },
      { icon: "check", title: "बड़ी आपूर्ति", desc: "पाँच राज्यों में ट्रकलोड डिलीवरी — समय पर, हर बार।" },
    ],
    cta_title: "उनसे बात करें जो आपके पाइप बनाते हैं।",
    cta_desc: "कोई कॉल सेंटर नहीं। कोई बिचौलिया नहीं। सीधे तमलवाडी में मुळगे परिवार से बात करें।",
    cta_button: "कॉल 97679 24848",
  },
  mr: {
    overline: "महानंदी विषयी",
    title: "भारतीय शेतकरी आणि डीलर्स आमच्यावर का विश्वास ठेवतात.",
    intro:
      "१९७८ पासून, महानंदी पाईप्सचा एकच उद्देश राहिला आहे — प्रामाणिक, मजबूत उत्पादने जी भारतीय शेतीच्या कठीण परिस्थितीत टिकतील. दोन पिढ्यांपासून आमचे ग्राहक पुन्हा पुन्हा आमच्याकडून खरेदी करत आहेत.",
    quality_label: "प्रत्येक मीटरमध्ये काय आहे",
    items: [
      { icon: "award", title: "ISI-दर्जाची सामग्री", desc: "केवळ प्रमाणित LDPE, LLDPE आणि PVC कंपाउंडचा वापर." },
      { icon: "microscope", title: "इन-हाउस लॅब चाचणी", desc: "प्रत्येक बॅचची भिंत-जाडी, दाब-रेटिंग आणि UV प्रतिरोध तपासला जातो." },
      { icon: "wrench", title: "अचूक एक्सट्रूजन", desc: "एकसमान बोरचे पाईप, ओव्हॅलिटीशिवाय." },
      { icon: "leaf", title: "UV-स्थिर", desc: "भारतीय उन्हासाठी तयार — प्रत्येक हंगाम, प्रत्येक वर्ष." },
      { icon: "users", title: "डीलर-प्रथम दर", desc: "थेट फॅक्टरीतून दर — तुमचा नफा सुरक्षित." },
      { icon: "check", title: "मोठ्या प्रमाणावर वितरण", desc: "पाच राज्यांत ट्रकलोड डिलिव्हरी — वेळेवर, प्रत्येक वेळी." },
    ],
    cta_title: "ज्यांनी पाईप बनवले त्यांच्याशीच बोला.",
    cta_desc: "कोणताही कॉल सेंटर नाही. कोणताही मध्यस्थ नाही. थेट तमलवाडीत मुळगे कुटुंबाशी बोला.",
    cta_button: "कॉल ९७६७९ २४८४८",
  },
  kn: {
    overline: "ಮಹಾನಂದಿ ಬಗ್ಗೆ",
    title: "ಭಾರತೀಯ ರೈತರು ಮತ್ತು ಡೀಲರ್‌ಗಳು ನಮ್ಮನ್ನು ಏಕೆ ನಂಬುತ್ತಾರೆ.",
    intro:
      "1978ರಿಂದ ಮಹಾನಂದಿ ಪೈಪ್ಸ್ ಪ್ರಾಮಾಣಿಕ ಮತ್ತು ಮಜಬೂತ ಉತ್ಪನ್ನಗಳಿಗಾಗಿ ನಿಲ್ಲುತ್ತಿದೆ. ಎರಡು ತಲೆಮಾರುಗಳಿಂದ ನಮ್ಮ ಗ್ರಾಹಕರು ಮತ್ತೆಮತ್ತೆ ನಮ್ಮಿಂದ ಕೊಂಡುಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ.",
    quality_label: "ಪ್ರತಿ ಮೀಟರ್‌ನಲ್ಲಿ ಏನಿದೆ",
    items: [
      { icon: "award", title: "ISI ಗುಣಮಟ್ಟದ ವಸ್ತುಗಳು", desc: "ಪ್ರಮಾಣೀಕೃತ LDPE, LLDPE, PVC ಸಂಯುಕ್ತಗಳು ಮಾತ್ರ." },
      { icon: "microscope", title: "ಇನ್-ಹೌಸ್ ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆ", desc: "ಪ್ರತಿ ಬ್ಯಾಚ್‌ನ ಗೋಡೆ-ದಪ್ಪ, ಒತ್ತಡ ಮತ್ತು UV ಪರೀಕ್ಷೆ." },
      { icon: "wrench", title: "ನಿಖರ ಎಕ್ಸ್‌ಟ್ರೂಷನ್", desc: "ಏಕರೂಪ ಬೋರ್‌ಗಳು, ಓವಲಿಟಿ ಇಲ್ಲ." },
      { icon: "leaf", title: "UV ಸ್ಥಿರ", desc: "ಭಾರತೀಯ ಸೂರ್ಯನಿಗಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ — ಪ್ರತಿ ಋತು." },
      { icon: "users", title: "ಡೀಲರ್ ಮೊದಲು ಬೆಲೆ", desc: "ನೇರ ಫ್ಯಾಕ್ಟರಿ ದರ — ನಿಮ್ಮ ಲಾಭ ಸುರಕ್ಷಿತ." },
      { icon: "check", title: "ಬೃಹತ್ ಸಾಗಣೆ", desc: "ಐದು ರಾಜ್ಯಗಳಲ್ಲಿ ಸಮಯಕ್ಕೆ ತಲುಪಿಸುವ ಟ್ರಕ್‌ಲೋಡ್." },
    ],
    cta_title: "ಪೈಪ್ ತಯಾರಿಸುವವರೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ.",
    cta_desc: "ಕಾಲ್ ಸೆಂಟರ್ ಇಲ್ಲ. ಮಧ್ಯವರ್ತಿ ಇಲ್ಲ. ತಮಲ್ವಾಡಿಯಲ್ಲಿ ಮುಲ್ಗೆ ಕುಟುಂಬದೊಂದಿಗೆ ನೇರವಾಗಿ.",
    cta_button: "ಕರೆ 97679 24848",
  },
  te: {
    overline: "మహానంది గురించి",
    title: "భారతీయ రైతులు, డీలర్లు మమ్మల్ని ఎందుకు నమ్ముతారు.",
    intro:
      "1978 నుండి మహానంది పైప్స్ ఒక్క విషయం కోసమే నిలబడింది — నిజాయితీగా, బలంగా ఉన్న ఉత్పత్తులు. రెండు తరాలుగా మా కస్టమర్లు మళ్ళీ మళ్ళీ మా దగ్గర కొంటున్నారు.",
    quality_label: "ప్రతి మీటర్‌లో ఏం ఉంటుంది",
    items: [
      { icon: "award", title: "ISI-గ్రేడ్ మెటీరియల్స్", desc: "ధృవీకరించబడిన LDPE, LLDPE, PVC సంయోగాలు మాత్రమే." },
      { icon: "microscope", title: "ఇన్-హౌస్ ల్యాబ్ టెస్టింగ్", desc: "ప్రతి బ్యాచ్‌కి గోడ-మందం, ఒత్తిడి, UV పరీక్ష." },
      { icon: "wrench", title: "ఖచ్చితమైన ఎక్స్‌ట్రూషన్", desc: "ఏకరూప బోర్‌లు, ఓవాలిటీ లేదు." },
      { icon: "leaf", title: "UV-స్థిరం", desc: "భారతీయ సూర్యుని కోసం తయారీ — ప్రతి సీజన్." },
      { icon: "users", title: "డీలర్-మొదట ధర", desc: "ఫ్యాక్టరీ నుండి నేరుగా — మీ లాభం సురక్షితం." },
      { icon: "check", title: "బల్క్ లాజిస్టిక్స్", desc: "ఐదు రాష్ట్రాలకు సకాలంలో ట్రక్‌లోడ్‌లు." },
    ],
    cta_title: "మీ పైపులను తయారు చేసేవారితో నేరుగా మాట్లాడండి.",
    cta_desc: "కాల్ సెంటర్లు లేవు. మధ్యవర్తులు లేరు. తమల్వాడిలో ముల్గే కుటుంబంతో నేరుగా.",
    cta_button: "కాల్ 97679 24848",
  },
  ta: {
    overline: "மகாநந்தி பற்றி",
    title: "இந்திய விவசாயிகள் மற்றும் டீலர்கள் ஏன் எங்களை நம்புகிறார்கள்.",
    intro:
      "1978 முதல், மகாநந்தி பைப்ஸ் ஒரே ஒரு விஷயத்திற்காக நின்றது — நேர்மையான, கடின உழைப்பு கொண்ட தயாரிப்புகள். இரண்டு தலைமுறைகளாக எங்கள் வாடிக்கையாளர்கள் மீண்டும் மீண்டும் எங்களிடமிருந்து வாங்குகிறார்கள்.",
    quality_label: "ஒவ்வொரு மீட்டரிலும் என்ன உள்ளது",
    items: [
      { icon: "award", title: "ISI-தர பொருட்கள்", desc: "சான்றளிக்கப்பட்ட LDPE, LLDPE, PVC சேர்மங்கள் மட்டுமே." },
      { icon: "microscope", title: "உள்ளக லேப் சோதனை", desc: "ஒவ்வொரு தொகுதியின் சுவர் தடிமன், அழுத்தம், UV எதிர்ப்பு சோதனை." },
      { icon: "wrench", title: "துல்லியமான வெளியேற்றம்", desc: "ஒரே சீர் துளை, ஓவாலிட்டி இல்லாதது." },
      { icon: "leaf", title: "UV-நிலையானது", desc: "இந்திய சூரியனுக்காக கட்டப்பட்டது — ஒவ்வொரு பருவத்திற்கும்." },
      { icon: "users", title: "டீலர் முன்னுரிமை விலை", desc: "நேரடியாக தொழிற்சாலையிலிருந்து — உங்கள் லாபம் பாதுகாப்பானது." },
      { icon: "check", title: "மொத்த விநியோகம்", desc: "ஐந்து மாநிலங்களுக்கு குறித்த நேரத்தில் டிரக்லோடு." },
    ],
    cta_title: "உங்கள் குழாய்களை உருவாக்குபவர்களுடன் நேரடியாக பேசுங்கள்.",
    cta_desc: "கால் சென்டர்கள் இல்லை. இடைத்தரகர்கள் இல்லை. தமல்வாடியில் முல்கே குடும்பத்துடன் நேரடியாக.",
    cta_button: "அழைப்பு 97679 24848",
  },
};

const ICON_MAP = {
  award: Award,
  microscope: Microscope,
  wrench: Wrench,
  leaf: Leaf,
  users: Users,
  check: CheckCircle2,
};

const About = () => {
  const { lang } = useLang();
  const data = ABOUT_TEXT[lang] || ABOUT_TEXT.en;

  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 sm:py-32 bg-[#F7F5F0] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#1A4D2E]/5 blur-3xl"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Top intro grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#D97706]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-[#D97706]">
                {data.overline}
              </span>
            </div>
            <h2
              data-testid="about-title"
              className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-[1.05] tracking-tighter text-[#1C1917]"
            >
              {data.title}
            </h2>
            <p
              data-testid="about-intro"
              className="mt-8 text-base md:text-lg text-stone-700 leading-relaxed"
            >
              {data.intro}
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <div className="border-l-2 border-[#1A4D2E] pl-4 py-1">
                <div className="font-display font-black text-3xl md:text-4xl text-[#1A4D2E] tracking-tighter">
                  47+
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 mt-1">
                  Years
                </div>
              </div>
              <div className="border-l-2 border-[#1A4D2E] pl-4 py-1">
                <div className="font-display font-black text-3xl md:text-4xl text-[#1A4D2E] tracking-tighter">
                  2
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 mt-1">
                  Generations
                </div>
              </div>
              <div className="border-l-2 border-[#1A4D2E] pl-4 py-1">
                <div className="font-display font-black text-3xl md:text-4xl text-[#1A4D2E] tracking-tighter">
                  7
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600 mt-1">
                  Products
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <img
                data-testid="about-hero-image"
                src={ABOUT_IMAGE}
                alt="Irrigation in Indian fields"
                loading="lazy"
                className="w-full h-[420px] md:h-[520px] object-cover border border-[#E7E5E4]"
              />
              <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-4 bg-[#1A4D2E] text-white px-6 py-4 shadow-[8px_8px_0_0_#1C1917]">
                <div className="w-2 h-2 bg-[#D97706] rounded-full animate-pulse" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-200">
                    Running Since
                  </div>
                  <div className="font-display font-black text-3xl tracking-tighter">
                    1978
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 hidden md:block bg-[#D97706] text-white px-5 py-3 font-display font-bold text-sm tracking-widest uppercase shadow-[6px_6px_0_0_#1C1917]">
                Family Run
              </div>
            </div>
          </div>
        </div>

        {/* Quality features grid */}
        <div className="border-t border-[#D6D3D1] pt-16">
          <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#1A4D2E] mb-10">
            — {data.quality_label}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D6D3D1] border border-[#D6D3D1]">
            {data.items.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.icon}
                  data-testid={`about-feature-${item.icon}`}
                  className="group bg-white p-7 md:p-8 transition-colors hover:bg-[#1A4D2E] hover:text-white"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-[#F7F5F0] border border-[#E7E5E4] group-hover:bg-[#D97706] group-hover:border-[#D97706] transition-colors mb-6">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-[#1A4D2E] group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="font-display font-bold text-lg md:text-xl tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 group-hover:text-stone-200 leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-16 bg-[#1C1917] text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 justify-between">
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              {data.cta_title}
            </h3>
            <p className="mt-3 text-base text-stone-300 leading-relaxed">
              {data.cta_desc}
            </p>
          </div>
          <a
            data-testid="about-cta-call"
            href="tel:+919767924848"
            className="shrink-0 group inline-flex items-center gap-3 px-7 py-4 bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold uppercase tracking-widest transition-all hover:shadow-[6px_6px_0_0_#1A4D2E]"
          >
            {data.cta_button}
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
