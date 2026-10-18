"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const cards = [
  { key: "frontend" as const, icon: "⌘", iconClass: "skill-card-icon--purple", tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack"] },
  { key: "backend" as const, icon: "{ }", iconClass: "skill-card-icon--blue", tags: ["Node.js", "NestJS", "Express", "REST API"] },
  { key: "databases" as const, icon: "◉", iconClass: "skill-card-icon--violet", tags: ["PostgreSQL", "TypeORM", "DBeaver"] },
  { key: "development" as const, icon: "＋", iconClass: "skill-card-icon--purple", tags: ["DDD", "Microservices", "Clean Code"] },
  { key: "tools" as const, icon: "⌁", iconClass: "skill-card-icon--blue", tags: ["Git", "Docker", "RabbitMQ"] },
  { key: "workflow" as const, icon: "↗", iconClass: "skill-card-icon--soft", tags: ["API Gateway", "Keycloak", "PWA", "Linux"] },
];

export function Skills() {
  const { translations } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    section.classList.add("skills-scroll-ready");

    if (typeof IntersectionObserver === "undefined") {
      section.classList.add("skills-scroll-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          section.classList.toggle("skills-scroll-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      section.classList.remove("skills-scroll-ready", "skills-scroll-visible");
    };
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="skills-section relative overflow-hidden py-20 sm:py-24 lg:py-0">
      <div className="skills-light skills-light--purple" aria-hidden="true" />
      <div className="skills-light skills-light--blue" aria-hidden="true" />
      <div className="skills-noise" aria-hidden="true" />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <header className="skills-header max-w-3xl">
          <div className="skills-reveal skills-reveal--label flex items-center gap-4">
            <span className="skills-eyebrow font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
              {translations.skills.label}
            </span>
            <span className="skills-header-line h-px w-12" aria-hidden="true" />
          </div>

          <h2 className="skills-title mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.7rem]">
            <span className="skills-word">{translations.skills.titleLine1}</span>
            <span className="skills-word">{translations.skills.titleLine2}</span>
            <span className="skills-word">{translations.skills.titleLine3}</span>
            <span className="skills-word">{translations.skills.titleLine4}</span>
            <br className="hidden sm:block" />
            <span className="skills-word">{translations.skills.titleLine5}</span>
            <span className="skills-word">{translations.skills.titleLine6}</span>
            <span className="skills-word">{translations.skills.titleLine7}</span>
            <span className="skills-word skills-gradient-text">{translations.skills.titleGradient}</span>
          </h2>

          <p className="skills-intro mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
            {translations.skills.intro}
          </p>
        </header>

        <div className="skills-visual-area relative mt-14 sm:mt-16 lg:mt-20">
          <div className="skills-grid relative z-20">
            {cards.map((card, index) => (
              <article key={card.key} className="skill-card" tabIndex={0}>
                <div className="skill-card-glow" />

                <div className="skill-card-content">
                  <div className="skill-card-top">
                    <div className={`skill-card-icon ${card.iconClass}`}>
                      <span>{card.icon}</span>
                    </div>
                    <span className="skill-card-index">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="skill-card-heading">
                    <h3>{translations.skills.cards[card.key].title}</h3>
                    <span className="skill-card-arrow" aria-hidden="true">↗</span>
                  </div>

                  <p className="skill-card-description">{translations.skills.cards[card.key].description}</p>

                  <div className="skill-tags">
                    {card.tags.map((tag) => (
                      <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="skills-bottom mt-14 sm:mt-16 flex items-center">
            <span className="skills-bottom-line" aria-hidden="true" />
            <span className="skills-bottom-text">{translations.skills.bottomNote}</span>
            <span className="skills-bottom-line" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="section-wave section-wave--skills-experience pointer-events-none absolute bottom-[-1px] left-0 z-[40] !w-full" aria-hidden="true">
        <svg className="section-wave__svg" viewBox="0 0 1440 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="experienceBackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B8F4E" stopOpacity="0.055" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#6B8F4E" stopOpacity="0.055" />
            </linearGradient>
            <linearGradient id="experienceMiddleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.040" />
              <stop offset="50%" stopColor="#6B8F4E" stopOpacity="0.018" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.040" />
            </linearGradient>
            <filter id="experienceWaveGlow2" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path
            className="section-wave__back"
            fill="url(#experienceBackGradient)"
            filter="url(#experienceWaveGlow2)"
            d="M 0 42 C 140 14, 280 12, 425 46 C 565 80, 700 98, 835 62 C 970 28, 1095 12, 1225 42 C 1320 64, 1380 68, 1440 50 L 1440 170 L 0 170 Z"
          />
          <path
            className="section-wave__middle"
            fill="url(#experienceMiddleGradient)"
            d="M 0 60 C 140 84, 280 90, 425 56 C 565 24, 700 8, 835 40 C 970 72, 1095 92, 1225 58 C 1320 36, 1380 32, 1440 52 L 1440 170 L 0 170 Z"
          />
          <path
            className="section-wave__main"
            fill="var(--background)"
            d="M 0 50 C 140 26, 285 24, 430 58 C 565 90, 700 104, 840 66 C 975 30, 1100 18, 1230 50 C 1320 72, 1380 76, 1440 58 L 1440 170 L 0 170 Z"
          />
        </svg>
      </div>
    </section>
  );
}
