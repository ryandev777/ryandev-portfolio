"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/i18n/LanguageContext";

const links = [
  { id: "about", index: "01", key: "about" as const },
  { id: "work", index: "02", key: "work" as const },
  { id: "skills", index: "03", key: "skills" as const },
  { id: "experience", index: "04", key: "experience" as const },
  { id: "contact", index: "05", key: "contact" as const },
];

export function Navbar() {
  const { translations, language, toggleLanguage } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- flips only once, after hydration, to avoid theme mismatch
    setMounted(true);
  }, []);

  const isDarkMode = mounted && resolvedTheme === "dark";

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((open) => {
      const next = !open;
      document.body.style.overflow = next ? "hidden" : "";
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme(isDarkMode ? "light" : "dark");
  };

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileMenu();
    };

    const onResize = () => {
      if (window.innerWidth > 900 && isMobileMenuOpen) closeMobileMenu();
    };

    document.addEventListener("keydown", onEscape);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="site-navbar fixed left-0 top-0 z-50 w-full" aria-label="Main navigation">
      <div className="site-navbar__inner">
        <a
          href="#"
          className="site-navbar__logo"
          aria-label="Ryan — home"
          onClick={closeMobileMenu}
        >
          <span>Ryan</span>
          <span className="site-navbar__logo-dot">.</span>
        </a>

        <div className="site-navbar__navigation">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="site-navbar__link">
              <span className="site-navbar__index">{link.index}</span>
              <span className="site-navbar__label">{translations.navbar[link.key]}</span>
            </a>
          ))}
        </div>

        <div className="site-navbar__controls">
          <button
            type="button"
            className="site-navbar__language"
            aria-label={language === "en" ? "Switch to Portuguese" : "Switch to English"}
            onClick={toggleLanguage}
          >
            <span>{language === "en" ? "EN" : "PT"}</span>
          </button>

          <span className="site-navbar__divider" aria-hidden="true" />

          <button
            type="button"
            className={`site-navbar__theme${isDarkMode ? " is-dark" : ""}`}
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDarkMode}
            onClick={toggleTheme}
          >
            <span className="site-navbar__theme-icon site-navbar__theme-icon--sun" aria-hidden="true">☀</span>
            <span className="site-navbar__theme-icon site-navbar__theme-icon--moon" aria-hidden="true">☾</span>
            <span className="site-navbar__theme-knob">{isDarkMode ? "☾" : "☀"}</span>
          </button>
        </div>

        <button
          type="button"
          className={`site-navbar__mobile${isMobileMenuOpen ? " is-open" : ""}`}
          aria-label={
            isMobileMenuOpen
              ? language === "en" ? "Close navigation menu" : "Fechar menu de navegação"
              : language === "en" ? "Open navigation menu" : "Abrir menu de navegação"
          }
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMobileMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`site-navbar__mobile-menu${isMobileMenuOpen ? " is-open" : ""}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <button
          type="button"
          className="site-navbar__mobile-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          tabIndex={-1}
        />

        <div className="site-navbar__mobile-content">
          <div className="site-navbar__mobile-header">
            <span className="site-navbar__mobile-label">
              {language === "en" ? "Navigation" : "Navegação"}
            </span>
            <span className="site-navbar__mobile-header-line" aria-hidden="true" />
          </div>

          <nav className="site-navbar__mobile-navigation" aria-label="Mobile navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="site-navbar__mobile-link"
                tabIndex={-1}
                onClick={closeMobileMenu}
              >
                <span className="site-navbar__mobile-index">{link.index}</span>
                <span className="site-navbar__mobile-link-label">
                  {translations.navbar[link.key]}
                </span>
                <span className="site-navbar__mobile-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>

          <div className="site-navbar__mobile-footer">
            <button type="button" className="site-navbar__mobile-language" onClick={toggleLanguage}>
              <span className="site-navbar__mobile-control-label">
                {language === "en" ? "Language" : "Idioma"}
              </span>
              <span className="site-navbar__mobile-language-value">
                {language === "en" ? "EN" : "PT"}
              </span>
            </button>

            <button
              type="button"
              className={`site-navbar__theme${isDarkMode ? " is-dark" : ""}`}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
              onClick={toggleTheme}
            >
              <span className="site-navbar__theme-icon site-navbar__theme-icon--moon" aria-hidden="true">☾</span>
              <span className="site-navbar__theme-icon site-navbar__theme-icon--sun" aria-hidden="true">☀</span>
              <span className="site-navbar__theme-knob">{isDarkMode ? "☾" : "☀"}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
