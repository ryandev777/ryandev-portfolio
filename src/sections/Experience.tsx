"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/scrollAnimations";
import { useLanguage } from "@/i18n/LanguageContext";

const jobTags = [
  ["NestJS", "React", "TypeScript", "TypeORM", "PostgreSQL", "DDD"],
  ["Next.js", "Prisma", "Supabase", "PostgreSQL", "PWA"],
  ["JavaScript", "HTML", "CSS", "PWA"],
  [],
];

export function Experience() {
  const { translations } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".experience-step");
      const progressFill = section.querySelector<HTMLElement>(".experience-progress-fill");
      const label = section.querySelector<HTMLElement>(".experience-label");
      const words = gsap.utils.toArray<HTMLElement>(".experience-word");
      const intro = section.querySelector<HTMLElement>(".experience-intro");
      const bottom = section.querySelector<HTMLElement>(".experience-bottom");
      const process = section.querySelector<HTMLElement>(".experience-process");
      const backgroundWord = section.querySelector<HTMLElement>(".experience-background-word");

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        gsap.set([label, ...words, intro, ...steps, bottom].filter(Boolean), { opacity: 1, y: 0, x: 0 });
        if (progressFill) gsap.set(progressFill, { height: "100%" });
        return;
      }

      gsap.set(label, { opacity: 0, y: 18 });
      gsap.set(words, { opacity: 0, y: 28 });
      gsap.set(intro, { opacity: 0, y: 22 });
      gsap.set(steps, { opacity: 0.28, x: 0 });
      gsap.set(bottom, { opacity: 0, y: 18 });
      if (progressFill) gsap.set(progressFill, { height: "0%" });

      const introTimeline = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
      });

      introTimeline
        .to(label, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" })
        .to(words, { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out" }, "-=0.38")
        .to(intro, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.38");

      if (progressFill && process) {
        gsap.to(progressFill, {
          height: "100%",
          ease: "none",
          scrollTrigger: { trigger: process, start: "top 58%", end: "bottom 58%", scrub: 0.4 },
        });
      }

      steps.forEach((step) => {
        const number = step.querySelector<HTMLElement>(".experience-step-number");
        const content = step.querySelector<HTMLElement>(".experience-step-content");

        gsap.fromTo(
          step,
          { opacity: 0.28, x: -8 },
          {
            opacity: 1,
            x: 5,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 68%",
              end: "top 42%",
              scrub: 0.5,
              onEnter: () => step.classList.add("is-active"),
              onEnterBack: () => step.classList.add("is-active"),
            },
          },
        );

        if (content) {
          gsap.fromTo(
            content,
            { y: 20, opacity: 0.45 },
            { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: step, start: "top 72%", end: "top 45%", scrub: 0.5 } },
          );
        }

        if (number) {
          gsap.fromTo(
            number,
            { y: 8, opacity: 0.55 },
            { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: step, start: "top 70%", end: "top 45%", scrub: 0.5 } },
          );
        }
      });

      if (backgroundWord) {
        gsap.to(backgroundWord, {
          y: -80,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      }

      gsap.to(bottom, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: bottom, start: "top 82%", once: true },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="experience-section relative overflow-hidden py-20 sm:py-28 lg:py-40">
      <div className="experience-background" aria-hidden="true">
        <span className="experience-background-word">EXPERIENCE</span>
      </div>

      <div className="experience-orb experience-orb--purple" aria-hidden="true" />
      <div className="experience-orb experience-orb--blue" aria-hidden="true" />

      <div className="experience-mini-orbs" aria-hidden="true">
        <span className="experience-mini-orb experience-mini-orb--one" />
        <span className="experience-mini-orb experience-mini-orb--two" />
        <span className="experience-mini-orb experience-mini-orb--three" />
        <span className="experience-mini-orb experience-mini-orb--four" />
        <span className="experience-mini-orb experience-mini-orb--five" />
        <span className="experience-mini-orb experience-mini-orb--six" />
      </div>

      <div className="experience-light-field" aria-hidden="true">
        <span className="experience-light experience-light--one" />
        <span className="experience-light experience-light--two" />
        <span className="experience-light experience-light--three" />
        <span className="experience-light experience-light--four" />
        <span className="experience-light experience-light--five" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <header className="experience-header max-w-3xl">
          <div className="experience-label flex items-center gap-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
              {translations.experience.label}
            </span>
            <span className="experience-header-line h-px w-12" aria-hidden="true" />
          </div>

          <h2 className="experience-title mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]">
            <span className="experience-word">{translations.experience.titleLine1}</span>
            <span className="experience-word">{translations.experience.titleLine2}</span>
            <span className="experience-word">{translations.experience.titleLine3}</span>
          </h2>

          <p className="experience-intro mt-6 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
            {translations.experience.intro}
          </p>
        </header>

        <div className="experience-process">
          <div className="experience-progress" aria-hidden="true">
            <div className="experience-progress-track" />
            <div className="experience-progress-fill" />
          </div>

          {translations.experience.jobs.map((job, index) => (
            <article key={job.role} className="experience-step" data-step={String(index + 1).padStart(2, "0")}>
              <div className="experience-step-number">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-step-content">
                <div className="experience-step-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{job.meta}</span>
                </div>

                <h3>{job.role}</h3>
                <p className="experience-company">{job.company}</p>
                <p>{job.description}</p>

                {jobTags[index].length > 0 && (
                  <div className="experience-tags">
                    {jobTags[index].map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="experience-bottom">
          <span className="experience-bottom-line" aria-hidden="true" />
          <span className="experience-bottom-text">{translations.experience.bottom}</span>
          <span className="experience-bottom-line" aria-hidden="true" />
        </div>
      </div>

      <div className="experience-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="experienceWaveBackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B8F4E" stopOpacity="0.055" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#6B8F4E" stopOpacity="0.055" />
            </linearGradient>
            <linearGradient id="experienceWaveMiddleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.040" />
              <stop offset="50%" stopColor="#6B8F4E" stopOpacity="0.018" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.040" />
            </linearGradient>
            <filter id="experienceWaveGlow3" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path
            className="experience-wave__back"
            fill="url(#experienceWaveBackGradient)"
            filter="url(#experienceWaveGlow3)"
            d="M 0 42 C 140 14, 280 12, 425 46 C 565 80, 700 98, 835 62 C 970 28, 1095 12, 1225 42 C 1320 64, 1380 68, 1440 50 L 1440 170 L 0 170 Z"
          />
          <path
            className="experience-wave__middle"
            fill="url(#experienceWaveMiddleGradient)"
            d="M 0 60 C 140 84, 280 90, 425 56 C 565 24, 700 8, 835 40 C 970 72, 1095 92, 1225 58 C 1320 36, 1380 32, 1440 52 L 1440 170 L 0 170 Z"
          />
          <path
            className="experience-wave__main"
            fill="var(--background)"
            d="M 0 50 C 140 26, 285 24, 430 58 C 565 90, 700 104, 840 66 C 975 30, 1100 18, 1230 50 C 1320 72, 1380 76, 1440 58 L 1440 170 L 0 170 Z"
          />
        </svg>
      </div>
    </section>
  );
}
