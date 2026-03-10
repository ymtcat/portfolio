"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "ja" | "en";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (ja: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "ja",
  toggleLang: () => {},
  t: (ja) => ja,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ja");

  const toggleLang = () => setLang((l) => (l === "ja" ? "en" : "ja"));
  const t = (ja: string, en: string) => (lang === "ja" ? ja : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
