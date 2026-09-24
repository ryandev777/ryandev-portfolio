"use client";

import { useEffect, useRef, useState } from "react";
import {
  gsap,
  ScrollTrigger,
  revealOnScroll,
  revealGroup,
  subtleParallax,
  cleanupScrollAnimations,
} from "@/lib/scrollAnimations";
import { useLanguage } from "@/i18n/LanguageContext";

const stats = [
  { value: 300, key: "coffees" as const },
  { value: 5, key: "projects" as const },
  { value: 100, key: "tables" as const },
];

export function About() {
  const { translations } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let hasAnimated = false;
    let animationFrame: number | undefined;

    const ctx = gsap.context(() => {
      const header = section.querySelector<HTMLElement>("header");
      if (header) revealOnScroll(header, { y: 35, duration: 0.75, start: "top 88%" });

      const title = section.querySelector<HTMLElement>(".about-title");
      if (title) {
        gsap.set(title, { opacity: 0, y: 24 });
        gsap.to(title, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 88%", end: "top 65%", scrub: 0.7 },
        });
      }

      const leftContent = section.querySelector<HTMLElement>(".about-left-content");
      if (leftContent) revealOnScroll(leftContent, { y: 30, duration: 0.8, start: "top 86%" });

      const rightContent = section.querySelector<HTMLElement>(".about-right-content");
      if (rightContent) revealOnScroll(rightContent, { y: 30, duration: 0.8, delay: 0.08, start: "top 86%" });

      const bodyText = Array.from(section.querySelectorAll<HTMLElement>(".about-body-text"));
      if (bodyText.length) revealGroup(bodyText, { y: 20, duration: 0.65, stagger: 0.08, start: "top 88%" });

      const orbGlow = section.querySelector<HTMLElement>(".about-center-halo--purple");
      if (orbGlow) subtleParallax(orbGlow, { y: -45, start: "top bottom", end: "bottom top" });

      const orbitDots = Array.from(section.querySelectorAll<HTMLElement>(".about-axis-node"));
      orbitDots.forEach((dot, index) => {
        gsap.to(dot, {
          y: index % 2 === 0 ? -16 : 12,
          x: index % 2 === 0 ? 8 : -8,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.5 },
        });
      });

      const statEls = Array.from(section.querySelectorAll<HTMLElement>(".about-stat"));
      if (statEls.length) revealGroup(statEls, { y: 22, duration: 0.7, stagger: 0.1, start: "top 90%" });

      const bottomMeta = section.querySelector<HTMLElement>(".about-bottom-meta");
      if (bottomMeta) revealOnScroll(bottomMeta, { y: 18, duration: 0.7, start: "top 94%" });

      const atmosphere = section.querySelector<HTMLElement>(".about-background-glow--purple");
      if (atmosphere) subtleParallax(atmosphere, { y: -25, start: "top bottom", end: "bottom top" });

      const firstStat = section.querySelector<HTMLElement>(".about-stat");

      if (firstStat) {
        ScrollTrigger.create({
          trigger: firstStat,
          start: "top 80%",
          once: true,
          onEnter: () => {
            if (hasAnimated) return;
            hasAnimated = true;

            const duration = 1400;
            const startTime = performance.now();

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);

              setAnimatedStats(stats.map((stat) => Math.floor(stat.value * eased)));

              if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
              } else {
                setAnimatedStats(stats.map((stat) => stat.value));
                animationFrame = undefined;
              }
            };

            animationFrame = requestAnimationFrame(animate);
          },
        });
      }

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      ctx.revert();
      cleanupScrollAnimations(section);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="about-section relative overflow-hidden pt-20 pb-44 sm:pt-24 sm:pb-2 lg:pt-28"
    >
      <div className="about-background-glow about-background-glow--purple pointer-events-none absolute" aria-hidden="true" />
      <div className="about-background-glow about-background-glow--blue pointer-events-none absolute" aria-hidden="true" />

      <div className="about-light-field pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="about-light-point about-light-point--one" />
        <span className="about-light-point about-light-point--two" />
        <span className="about-light-point about-light-point--three" />
        <span className="about-light-point about-light-point--four" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <header className="about-header relative">
          <div className="flex items-center gap-4">
            <span className="about-eyebrow font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
              {translations.about.eyebrow}
            </span>
            <span className="about-header-line about-floating-line h-px w-12" aria-hidden="true" />
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="about-title max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.7rem]">
              {translations.about.title}{" "}
              <span className="about-title-gradient-text">{translations.about.titleGradient}</span>
            </h2>

            <div className="about-header-index hidden shrink-0 pb-1 lg:block">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                {translations.about.headerIndex}
              </span>
            </div>
          </div>
        </header>

        <div className="about-main-grid relative mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_300px_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="about-center-axis pointer-events-none absolute left-1/2 top-1/2 hidden h-[430px] -translate-x-1/2 -translate-y-1/2 lg:block" aria-hidden="true">
            <span className="about-axis-line" />
            <span className="about-axis-node about-axis-node--top" />
            <span className="about-axis-node about-axis-node--middle" />
            <span className="about-axis-node about-axis-node--bottom" />
          </div>

          <div className="about-left-content relative lg:pr-8">
            <div className="about-content-block">
              <div className="flex items-center gap-3">
                <span className="about-section-number font-mono text-[9px] uppercase tracking-[0.18em]">01</span>
                <span className="about-section-label font-mono text-[10px] uppercase tracking-[0.18em]">
                  {translations.about.whoIAm}
                </span>
              </div>

              <div className="about-content-line mt-4" />

              <div className="mt-6 max-w-sm">
                <p className="about-intro text-lg font-medium leading-7 tracking-[-0.02em] sm:text-xl sm:leading-8">
                  {translations.about.intro}
                </p>
              </div>

              <div className="about-code-design mt-8 flex items-center gap-3">
                <span className="about-floating-dot relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                  <span className="about-floating-dot-pulse absolute h-2 w-2 rounded-full" />
                  <span className="about-floating-dot-core relative h-1.5 w-1.5 rounded-full" />
                </span>
                <span className="about-detail-line about-floating-line h-px w-8" aria-hidden="true" />
                <span className="about-detail-label font-mono text-[9px] uppercase tracking-[0.15em]">
                  {translations.about.codeDesign}
                </span>
              </div>
            </div>
          </div>

          <div className="about-orb-container relative flex h-[300px] w-full items-center justify-center sm:h-[340px]">
            <span className="about-center-halo about-center-halo--purple" aria-hidden="true" />
            <span className="about-center-halo about-center-halo--blue" aria-hidden="true" />

            <div className="about-center-orbit" aria-hidden="true">
              <span className="about-center-orbit__ring" />
              <span className="about-center-orbit__ring about-center-orbit__ring--two" />
              <span className="about-center-orbit__orb about-center-orbit__orb--purple" />
              <span className="about-center-orbit__orb about-center-orbit__orb--blue" />
            </div>

            <div className="about-center-core relative z-10" aria-hidden="true">
              <span className="about-center-core__inner" />
              <span className="about-center-core__shine" />
            </div>
          </div>

          <div className="about-right-content relative lg:pl-8">
            <div className="about-content-block">
              <div className="flex items-center gap-3">
                <span className="about-section-number font-mono text-[9px] uppercase tracking-[0.18em]">02</span>
                <span className="about-section-label font-mono text-[10px] uppercase tracking-[0.18em]">
                  {translations.about.whatIDo}
                </span>
              </div>

              <div className="about-content-line mt-4" />

              <div className="mt-6 max-w-sm">
                <p className="about-body-text text-sm leading-6 sm:text-[15px] sm:leading-7">
                  {translations.about.bodyText1}
                </p>
                <p className="about-body-text mt-5 text-sm leading-6 sm:text-[15px] sm:leading-7">
                  {translations.about.bodyText2}
                </p>
              </div>

              <div className="about-detail mt-8 flex items-center gap-3">
                <span className="about-detail-line h-px w-8" aria-hidden="true" />
                <span className="about-detail-label font-mono text-[9px] uppercase tracking-[0.15em]">
                  {translations.about.buildingWithIntention}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats mt-14 border-t pt-8 sm:mt-16 sm:pt-9">
          <div className="grid grid-cols-3 divide-x">
            {stats.map((stat, index) => (
              <div key={stat.key} className="about-stat group relative px-3 text-center sm:px-8">
                <span
                  className="about-stat-accent mx-auto mb-4 block h-px w-5 transition-all duration-500 group-hover:w-8"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-center">
                  <span className="about-stat-number text-4xl font-semibold leading-none tracking-[-0.055em] transition-all duration-300 group-hover:-translate-y-0.5 sm:text-5xl">
                    {animatedStats[index]}
                  </span>
                  <span className="about-stat-plus relative -top-1 ml-1 text-base font-semibold leading-none sm:-top-1.5 sm:text-lg">
                    +
                  </span>
                </div>

                <span className="about-stat-label mt-3 block font-mono text-[8px] font-medium uppercase tracking-[0.16em] sm:text-[9px]">
                  {translations.about.stats[stat.key]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-bottom-meta mt-7 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="about-meta-dot h-1.5 w-1.5 rounded-full" aria-hidden="true" />
            <span className="about-meta font-mono text-[9px] uppercase tracking-[0.18em]">
              {translations.about.basedIn}
            </span>
          </div>

          <span className="about-meta font-mono text-[9px] uppercase tracking-[0.18em]">
            {translations.about.available}
          </span>
        </div>
      </div>

      <div className="section-wave section-wave--about-work pointer-events-none absolute bottom-[-56px] left-0 z-[40] !w-full" aria-hidden="true">
        <svg className="section-wave__svg" viewBox="0 0 1440 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="aboutWorkBackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.060" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.028" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.060" />
            </linearGradient>
            <linearGradient id="aboutWorkMiddleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.045" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.020" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.045" />
            </linearGradient>
            <filter id="aboutWorkWaveGlow" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path
            className="section-wave__back"
            fill="url(#aboutWorkBackGradient)"
            filter="url(#aboutWorkWaveGlow)"
            d="M 0 38 C 130 10, 270 8, 410 42 C 550 76, 680 92, 815 56 C 950 22, 1080 8, 1210 38 C 1310 62, 1380 66, 1440 48 L 1440 170 L 0 170 Z"
          />
          <path
            className="section-wave__middle"
            fill="url(#aboutWorkMiddleGradient)"
            d="M 0 58 C 130 82, 270 88, 410 54 C 550 22, 680 8, 815 40 C 950 72, 1080 88, 1210 56 C 1310 34, 1380 30, 1440 50 L 1440 170 L 0 170 Z"
          />
          <path
            className="section-wave__main"
            fill="var(--background)"
            d="M 0 48 C 135 24, 280 22, 425 56 C 560 88, 690 100, 825 64 C 960 28, 1090 18, 1220 48 C 1320 72, 1380 74, 1440 56 L 1440 170 L 0 170 Z"
          />
        </svg>
      </div>
    </section>
  );
}
