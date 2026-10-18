"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { gsap, ScrollTrigger } from "@/lib/scrollAnimations";
import { useLanguage } from "@/i18n/LanguageContext";

const Ghost3D = dynamic(() => import("@/components/Ghost3D"), { ssr: false });

// Matches the CSS breakpoint below which the hero visual is hidden, so three.js never loads on small screens.
const DESKTOP_QUERY = "(min-width: 1110px)";

function subscribeToDesktop(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const heroStack = ["TypeScript", "Node.js", "NestJS", "React", "Next.js", "PostgreSQL"];

export function Hero() {
  const { translations } = useLanguage();
  const isDesktop = useSyncExternalStore(subscribeToDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, () => false);

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const visual = visualRef.current;

    if (!section || !content || !visual) return;

    const ctx = gsap.context(() => {
      gsap.from(content, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1,
        clearProps: "transform,opacity",
      });

      gsap.from(visual, {
        y: 16,
        opacity: 0,
        scale: 0.985,
        duration: 1,
        ease: "power3.out",
        delay: 0.15,
        clearProps: "transform,opacity",
      });

      const title = content.querySelector<HTMLElement>("h1");

      if (title) {
        const lines = Array.from(title.querySelectorAll<HTMLElement>(".hero-title-line"));

        if (lines.length) {
          gsap.set(lines, { opacity: 0, y: 14 });

          gsap.to(lines, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: title, start: "top 82%", end: "top 55%", scrub: 0.25 },
          });
        }
      }

      const description = content.querySelector<HTMLElement>(".hero-description");

      if (description) {
        gsap.set(description, { opacity: 0, y: 10 });

        gsap.to(description, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: description, start: "top 88%", end: "top 65%", scrub: 0.25 },
        });
      }

      gsap.to(content, {
        y: -70,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1.2, invalidateOnRefresh: true },
      });

      gsap.to(visual, {
        y: -50,
        scale: 0.96,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1.4, invalidateOnRefresh: true },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-section relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden"
    >
      <div className="hero-section-atmosphere pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42%]" aria-hidden="true" />
      <div className="hero-section-purple-light pointer-events-none absolute -bottom-10 left-[12%] z-0 h-[230px] w-[230px]" aria-hidden="true" />
      <div className="hero-section-blue-light pointer-events-none absolute -bottom-12 right-[12%] z-0 h-[240px] w-[240px]" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-28 lg:grid-cols-2 lg:px-8">
        <div ref={contentRef} className="relative z-30 max-w-2xl">
          <div className="hero-availability mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="hero-availability-pulse absolute inline-flex h-full w-full rounded-full" />
              <span className="hero-availability-dot relative inline-flex h-2 w-2 rounded-full" />
            </span>
            {translations.hero.availability}
          </div>

          <p className="hero-eyebrow mb-5 font-mono text-sm font-medium uppercase tracking-[0.18em]">
            {translations.hero.role}
          </p>

          <h1 className="hero-title text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            <span className="hero-title-line">{translations.hero.titleLine1}</span>
            <span className="hero-title-line">
              <span className="hero-title-gradient-text">{translations.hero.titleGradient}</span>
              <span> {translations.hero.titleLine2Suffix}</span>
            </span>
            <br />
            <span className="hero-title-line">{translations.hero.titleLine3}</span>
          </h1>

          <p className="hero-description mt-7 max-w-xl text-base leading-7 sm:text-lg">
            {translations.hero.description}
          </p>

          <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
            <div className="hero-primary-button-wrapper group relative w-fit">
              <div className="hero-button-corner hero-button-corner--top-left pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              <div className="hero-button-corner hero-button-corner--bottom-right pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />

              <a
                href="#work"
                className="hero-primary-button group relative z-10 flex items-center gap-4 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300"
              >
                <span>{translations.hero.viewWork}</span>
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">↗</span>
              </a>
            </div>

            <a
              href="#contact"
              className="hero-contact-button flex items-center gap-3 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300"
            >
              {translations.hero.contact}
            </a>
          </div>

          <div className="hero-stack mt-9 border-t pt-5">
            <span className="hero-stack-label font-mono text-[10px] font-medium uppercase tracking-[0.18em]">
              {translations.hero.stackLabel}
            </span>
            <ul className="mt-3 flex flex-wrap gap-2">
              {heroStack.map((tech) => (
                <li key={tech} className="hero-stack-item rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.04em]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={visualRef} className="hero-visual relative z-10 flex h-[470px] w-full items-center justify-center">
          <div className="hero-floating-ground pointer-events-none absolute left-1/2 top-[113%] z-[2]" aria-hidden="true" />
          <div className="hero-main-glow pointer-events-none absolute left-1/2 top-1/2 z-0 h-[480px] w-[480px]" aria-hidden="true" />
          <div className="hero-sphere-ambient pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[450px] w-[450px]" aria-hidden="true" />

          <div className="hero-sphere pointer-events-none absolute left-1/2 top-1/2 z-[5] h-[430px] w-[430px]" aria-hidden="true">
            <div className="hero-sphere-core absolute inset-0" />
            <div className="hero-purple-glow absolute -inset-20" />
            <div className="hero-blue-glow absolute -inset-24" />
            <div className="hero-inner-glow absolute inset-[55px]" />

            <span className="hero-orbit-dot hero-orbit-dot-1 absolute left-[7%] top-[25%]" />
            <span className="hero-orbit-dot hero-orbit-dot-2 absolute right-[5%] top-[29%]" />
            <span className="hero-orbit-dot hero-orbit-dot-3 absolute bottom-[14%] left-[12%]" />
            <span className="hero-orbit-dot hero-orbit-dot-4 absolute bottom-[18%] right-[10%]" />
          </div>

          <div className="hero-sketch-orbit hero-sketch-orbit-1 pointer-events-none absolute left-1/2 top-1/2 z-[8] h-[440px] w-[440px]" aria-hidden="true" />
          <div className="hero-sketch-orbit hero-sketch-orbit-2 pointer-events-none absolute left-1/2 top-1/2 z-[8] h-[500px] w-[500px]" aria-hidden="true" />
          <div className="hero-sketch-orbit hero-sketch-orbit-3 pointer-events-none absolute left-1/2 top-1/2 z-[8] h-[475px] w-[475px]" aria-hidden="true" />

          <span className="hero-light-orb hero-light-orb-1 pointer-events-none absolute left-[16%] top-[46%] z-[20]" aria-hidden="true" />
          <span className="hero-light-orb hero-light-orb-2 pointer-events-none absolute right-[11%] top-[50%] z-[20]" aria-hidden="true" />
          <span className="hero-light-orb hero-light-orb-3 pointer-events-none absolute bottom-[56%] left-[8%] z-[20]" aria-hidden="true" />

          <span className="hero-particle hero-particle-purple hero-particle-1 pointer-events-none absolute left-[12%] top-[8%] z-[25]" aria-hidden="true" />
          <span className="hero-particle hero-particle-purple hero-particle-3 pointer-events-none absolute bottom-[13%] left-[3%] z-[25]" aria-hidden="true" />
          <span className="hero-particle hero-particle-blue hero-particle-2 pointer-events-none absolute right-[11%] top-[17%] z-[25]" aria-hidden="true" />
          <span className="hero-particle hero-particle-blue hero-particle-4 pointer-events-none absolute bottom-[39%] right-[6%] z-[25]" aria-hidden="true" />
          <span className="hero-micro-particle pointer-events-none absolute left-[43%] top-[5%] z-[25]" aria-hidden="true" />

          {isDesktop && <Ghost3D className="hero-ghost absolute left-1/2 top-1/2 z-[30]" />}
        </div>
      </div>

      <div className="hero-wave pointer-events-none absolute bottom-[-74px] left-0 z-[40] w-full" aria-hidden="true">
        <svg className="hero-wave__svg" viewBox="0 0 1440 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            className="hero-wave__back"
            d="M 0 42 C 130 12, 270 10, 420 48 C 560 82, 690 105, 820 72 C 950 38, 1080 12, 1210 40 C 1300 58, 1370 65, 1440 48 L 1440 170 L 0 170 Z"
            fill="url(#heroBackGradient)"
            filter="url(#heroWaveGlow)"
          />
          <path
            className="hero-wave__middle"
            d="M 0 64 C 130 92, 270 98, 420 62 C 560 30, 690 10, 820 42 C 950 76, 1080 102, 1210 68 C 1300 46, 1370 38, 1440 58 L 1440 170 L 0 170 Z"
            fill="url(#heroMiddleGradient)"
          />
          <path
            className="hero-wave__main"
            d="M 0 52 C 140 28, 285 26, 430 62 C 565 96, 700 112, 835 72 C 970 32, 1095 20, 1225 52 C 1320 76, 1380 78, 1440 60 L 1440 170 L 0 170 Z"
          />
          <defs>
            <linearGradient id="heroBackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B8F4E" stopOpacity="0.075" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.032" />
              <stop offset="100%" stopColor="#6B8F4E" stopOpacity="0.075" />
            </linearGradient>
            <linearGradient id="heroMiddleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.060" />
              <stop offset="50%" stopColor="#6B8F4E" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.060" />
            </linearGradient>
            <filter id="heroWaveGlow" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
        </svg>
      </div>
    </section>
  );
}
