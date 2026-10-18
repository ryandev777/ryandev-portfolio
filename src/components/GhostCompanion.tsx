"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useLanguage } from "@/i18n/LanguageContext";

const Ghost3D = dynamic(() => import("@/components/Ghost3D"), { ssr: false });

const SECTIONS = ["home", "about", "work", "skills", "experience", "contact"] as const;

type SectionId = (typeof SECTIONS)[number];
type TipSection = Exclude<SectionId, "home">;

const TIP_TARGETS: Record<TipSection, SectionId> = {
  about: "work",
  work: "skills",
  skills: "experience",
  experience: "contact",
  contact: "home",
};

export function GhostCompanion() {
  const { translations } = useLanguage();
  const [section, setSection] = useState<SectionId>("home");
  const [sectionChanges, setSectionChanges] = useState(0);
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [hasActivated, setHasActivated] = useState(false);

  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => !!element);

    // A thin band across the middle of the viewport decides which section is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (!entry) return;

        setSection(entry.target.id as SectionId);
        setSectionChanges((count) => count + 1);
        // Defer loading three.js until the visitor actually scrolls past the hero.
        if (entry.target.id !== "home") setHasActivated(true);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const active = section !== "home";
  const tip = active ? translations.companion[section] : null;
  const target = active ? TIP_TARGETS[section] : null;

  return (
    <aside className={`ghost-companion ${active ? "is-active" : ""}`} aria-label={translations.companion.label} aria-hidden={!active}>
      <button
        type="button"
        className="ghost-companion__ghost"
        onClick={() => setBubbleOpen((open) => !open)}
        aria-label={bubbleOpen ? translations.companion.hide : translations.companion.show}
        tabIndex={active ? 0 : -1}
      >
        {hasActivated && (
          <Ghost3D
            className="h-full w-full"
            showChips={false}
            cameraDistance={4.1}
            cameraHeight={-0.1}
            externalHop={sectionChanges}
            paused={!active}
            greet={false}
          />
        )}
      </button>

      {tip && target && bubbleOpen && (
        <div key={section} className="ghost-companion__bubble">
          <p>{tip.text}</p>
          <a href={`#${target}`} className="ghost-companion__cta" tabIndex={active ? 0 : -1}>
            {tip.cta}
            <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="ghost-companion__close"
            onClick={() => setBubbleOpen(false)}
            aria-label={translations.companion.hide}
            tabIndex={active ? 0 : -1}
          >
            ×
          </button>
        </div>
      )}
    </aside>
  );
}
