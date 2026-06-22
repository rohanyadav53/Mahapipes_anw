import React, { createContext, useContext, useState, useMemo, useCallback } from "react";
import { translations, LANG_ORDER } from "@/i18n/translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  const t = useMemo(() => translations[lang] || translations.en, [lang]);

  const changeLang = useCallback((code) => {
    if (translations[code]) setLang(code);
  }, []);

  const value = useMemo(
    () => ({ lang, t, changeLang, languages: LANG_ORDER.map((c) => translations[c]) }),
    [lang, t, changeLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
};
