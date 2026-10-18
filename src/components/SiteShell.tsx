"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/scrollAnimations";
import { PageReveal } from "@/components/PageReveal";
import { Navbar } from "@/components/Navbar";
import { ScrollArrow } from "@/components/ScrollArrow";
import { GhostCompanion } from "@/components/GhostCompanion";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Work } from "@/sections/Work";
import { Skills } from "@/sections/Skills";
import { Experience } from "@/sections/Experience";
import { Contact } from "@/sections/Contact";

export function SiteShell() {
  useEffect(() => {
    const waveScrollTriggers: ScrollTrigger[] = [];

    const frame = requestAnimationFrame(() => {
      const waves = gsap.utils.toArray<HTMLElement>(".section-wave");

      waves.forEach((wave, index) => {
        const svg = wave.querySelector<SVGElement>(".section-wave__svg");

        if (!svg) return;

        const parallaxAmount = index === 0 ? -22 : -16;

        const tween = gsap.to(svg, {
          y: parallaxAmount,
          ease: "none",
          scrollTrigger: {
            trigger: wave,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        if (tween.scrollTrigger) waveScrollTriggers.push(tween.scrollTrigger);
      });

      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      waveScrollTriggers.forEach((trigger) => trigger.kill());
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <>
      <PageReveal />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Contact />
        <ScrollArrow />
      </main>

      <GhostCompanion />
    </>
  );
}
