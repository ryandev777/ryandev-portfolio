"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/scrollAnimations";
import { useLanguage } from "@/i18n/LanguageContext";

const projectMeta = [
  {
    number: "01",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    image: "/images/work/floriamo.png",
    liveHref: "https://floreia-lp.vercel.app/",
  },
  {
    number: "02",
    tags: ["React", "Next.js", "IndexedDB", "LaTeX"],
    image: "/images/work/resume-templates.png",
    liveHref: "https://resume-template-beryl.vercel.app/",
  },
  {
    number: "03",
    tags: ["Next.js", "Prisma", "Supabase", "TypeScript", "PostgreSQL"],
    image: "/images/work/desktop-barber.png",
    mobileImage: "/images/work/mobile-barberr.jpg",
    liveHref: "https://barbermaneger.vercel.app/",
  },
];

export function Work() {
  const { translations } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const fadeUp = (selector: string, y: number, start: string, end: string) => {
        const el = section.querySelector(selector);
        if (!el) return;

        gsap.fromTo(
          el,
          { opacity: 0, y },
          { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start, end, scrub: 1 } },
        );
      };

      fadeUp(".work-header", 70, "top 95%", "top 45%");
      fadeUp(".work-intro", 35, "top 90%", "top 55%");
      fadeUp(".work-projects-button", 35, "top 90%", "top 55%");
      fadeUp(".work-bottom", 40, "top 92%", "top 55%");

      const projects = Array.from(section.querySelectorAll<HTMLElement>(".work-project"));

      projects.forEach((project, index) => {
        const visual = project.querySelector<HTMLElement>(".work-project-visual");
        const info = project.querySelector<HTMLElement>(".work-project-info");

        if (visual) {
          gsap.fromTo(
            visual,
            { opacity: 0, y: 100, scale: 0.92 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: project, start: "top 92%", end: "top 35%", scrub: 1.2 },
            },
          );
        }

        if (info) {
          gsap.fromTo(
            info,
            { opacity: 0, x: index % 2 === 0 ? 70 : -70 },
            { opacity: 1, x: 0, ease: "none", scrollTrigger: { trigger: project, start: "top 82%", end: "top 38%", scrub: 1 } },
          );
        }
      });

      const dividers = Array.from(section.querySelectorAll<HTMLElement>(".work-project-divider"));

      dividers.forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: divider, start: "top 90%", end: "top 55%", scrub: 1 } },
        );
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="work-section relative overflow-hidden py-20 sm:py-24 lg:py-1">
      <div className="work-background-glow pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full" aria-hidden="true" />
      <div className="work-background-glow work-background-glow--secondary pointer-events-none absolute -left-52 bottom-20 h-[450px] w-[450px] rounded-full" aria-hidden="true" />

      <div className="work-light-field pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="work-light-point work-light-point--purple work-light-point--one" />
        <span className="work-light-point work-light-point--purple work-light-point--two" />
        <span className="work-light-point work-light-point--purple work-light-point--three" />
        <span className="work-light-point work-light-point--blue work-light-point--four" />
        <span className="work-light-point work-light-point--blue work-light-point--five" />
        <span className="work-light-point work-light-point--tiny work-light-point--six" />
        <span className="work-light-point work-light-point--tiny work-light-point--seven" />
        <span className="work-light-point work-light-point--tiny work-light-point--eight" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <header className="work-header mb-14 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-4">
            <span className="work-eyebrow font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
              {translations.work.eyebrow}
            </span>
            <span className="work-header-line h-px w-12" aria-hidden="true" />
          </div>

          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="work-title text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[3.7rem]">
                {translations.work.title}
                <br className="hidden sm:block" />
                {translations.work.titleBuilt}{" "}
                <span className="work-gradient-text">{translations.work.titleGradient}</span>
              </h2>

              <p className="work-intro mt-5 max-w-lg text-base leading-7 sm:text-lg sm:leading-8">
                {translations.work.intro}
              </p>
            </div>

            <div className="work-projects-button-area relative z-20 shrink-0">
              <span className="work-button-glow pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true" />

              <a
                href="https://github.com/ryandev777"
                target="_blank"
                rel="noopener noreferrer"
                className="work-projects-button group relative z-10 inline-flex w-fit items-center gap-4 rounded-full px-6 py-3.5 text-sm font-medium backdrop-blur-md"
              >
                <span>{translations.work.viewAll}</span>
                <span className="work-projects-button-icon flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  ↗
                </span>
              </a>

              <div className="work-corner-orbits pointer-events-none absolute left-1/2 top-full z-0" aria-hidden="true">
                <span className="work-corner-orb work-corner-orb--purple work-corner-orb--one">
                  <span className="work-corner-orb__core" />
                </span>
                <span className="work-corner-orb work-corner-orb--blue work-corner-orb--two">
                  <span className="work-corner-orb__core" />
                </span>
                <span className="work-corner-orb work-corner-orb--purple work-corner-orb--three">
                  <span className="work-corner-orb__core" />
                </span>
              </div>
            </div>
          </div>
        </header>

        {translations.work.projects.map((projectCopy, index) => {
          const meta = projectMeta[index];

          return (
            <div key={meta.number}>
              <article className="work-project grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.75fr)] lg:gap-14">
                <div className="work-project-visual relative overflow-hidden rounded-[22px]">
                  <span className="work-project-depth-glow work-project-depth-glow--purple" aria-hidden="true" />
                  <span className="work-project-depth-glow work-project-depth-glow--blue" aria-hidden="true" />

                  <div className="work-project-image relative z-10 flex min-h-[360px] items-center justify-center p-6 sm:min-h-[430px] sm:p-10 lg:min-h-[500px]">
                    {meta.mobileImage ? (
                      <div className="relative w-full pb-6 pr-6 sm:pb-8 sm:pr-10">
                        <Image
                          src={meta.image}
                          alt={projectCopy.title}
                          width={1901}
                          height={923}
                          className="work-project-real-image w-full"
                        />
                        <Image
                          src={meta.mobileImage}
                          alt=""
                          width={401}
                          height={707}
                          className="work-project-real-image absolute bottom-0 right-0 w-[24%]"
                        />
                      </div>
                    ) : (
                      <Image
                        src={meta.image}
                        alt={projectCopy.title}
                        width={800}
                        height={500}
                        className="work-project-real-image"
                      />
                    )}
                  </div>
                </div>

                <div className="work-project-info">
                  <div className="flex items-center gap-4">
                    <span className="work-project-number text-3xl font-medium tracking-[-0.04em] sm:text-4xl">
                      {meta.number}
                    </span>
                    <span className="work-project-number-line h-px w-5" aria-hidden="true" />
                  </div>

                  <h3 className="work-project-title mt-6 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                    {projectCopy.title}
                  </h3>

                  <div className="work-project-technologies mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.08em]">
                    {meta.tags.map((tag, tagIndex) => (
                      <span key={tag}>
                        {tag}
                        {tagIndex < meta.tags.length - 1 ? " · " : ""}
                      </span>
                    ))}
                  </div>

                  <p className="work-project-description mt-5 max-w-md text-sm leading-6 sm:text-[15px] sm:leading-7">
                    {projectCopy.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <div className="group relative w-fit">
                      <div className="work-project-corner pointer-events-none absolute -left-1.5 -top-1.5 h-3 w-3 border-l border-t transition-transform duration-500 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                      <div className="work-project-corner pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-b border-r transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />

                      <a
                        href={meta.liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-project-link work-project-link--primary group relative z-10 flex items-center gap-4 border px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300"
                      >
                        <span>{translations.work.liveDemo}</span>
                        <span className="text-sm transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>

              {index < translations.work.projects.length - 1 && <div className="work-project-divider my-12 h-px w-full sm:my-16 lg:my-20" aria-hidden="true" />}
            </div>
          );
        })}

        <div id="projects" className="work-bottom mt-16 flex items-center justify-between border-t pt-6 sm:mt-20">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em]">{translations.work.moreProjects}</span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] sm:block">{translations.work.codeDesign}</span>
        </div>
      </div>

      <div className="section-wave section-wave--work-skills pointer-events-none absolute bottom-[-1px] left-0 z-[40] !w-full" aria-hidden="true">
        <svg className="section-wave__svg" viewBox="0 0 1440 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="skillsBackGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6B8F4E" stopOpacity="0.055" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#6B8F4E" stopOpacity="0.055" />
            </linearGradient>
            <linearGradient id="skillsMiddleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.040" />
              <stop offset="50%" stopColor="#6B8F4E" stopOpacity="0.018" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.040" />
            </linearGradient>
            <filter id="skillsWaveGlow" x="-20%" y="-60%" width="140%" height="220%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>
          <path
            className="section-wave__back"
            fill="url(#skillsBackGradient)"
            filter="url(#skillsWaveGlow)"
            d="M 0 42 C 140 14, 280 12, 425 46 C 565 80, 700 98, 835 62 C 970 28, 1095 12, 1225 42 C 1320 64, 1380 68, 1440 50 L 1440 170 L 0 170 Z"
          />
          <path
            className="section-wave__middle"
            fill="url(#skillsMiddleGradient)"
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
