"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { EN } from "./en";
import { PT } from "./pt";

export type Language = "en" | "pt";

const translationFiles = {
  en: EN,
  pt: PT,
};

export type Translations = typeof EN;

interface LanguageContextValue {
  language: Language;
  translations: Translations;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("language");

    if (saved === "en" || saved === "pt") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate persisted preference once on mount
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);

    try {
      window.localStorage.setItem("language", next);
    } catch {
      // ignore storage errors (private mode, etc.)
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => {
      const next: Language = current === "en" ? "pt" : "en";

      try {
        window.localStorage.setItem("language", next);
      } catch {
        // ignore
      }

      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      translations: translationFiles[language],
      setLanguage,
      toggleLanguage,
    }),
    [language, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
