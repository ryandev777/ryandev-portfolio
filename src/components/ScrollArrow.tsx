"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollArrow() {
  const [isVisible, setIsVisible] = useState(true);
  const [direction, setDirection] = useState<"down" | "up">("down");

  const isScrolling = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const updateDirection = () => {
    const home = document.getElementById("home");

    if (!home) return;

    const homeBottom = home.getBoundingClientRect().bottom;

    setDirection(homeBottom > window.innerHeight * 0.5 ? "down" : "up");
  };

  useEffect(() => {
    const timeout = setTimeout(updateDirection);

    const onScroll = () => {
      if (isScrolling.current) return;
      updateDirection();
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", onScroll);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const onArrowClick = () => {
    if (isScrolling.current) return;

    const targetId = direction === "down" ? "contact" : "home";
    const target = document.getElementById(targetId);

    if (!target) return;

    isScrolling.current = true;
    setIsVisible(false);

    target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      isScrolling.current = false;
      updateDirection();
      setIsVisible(true);
    }, 1000);
  };

  return (
    <button
      type="button"
      className={[
        "scroll-arrow",
        !isVisible && "scroll-arrow--hidden",
        direction === "down" ? "scroll-arrow--down" : "scroll-arrow--up",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={direction === "down" ? "Scroll to contact" : "Back to top"}
      onClick={onArrowClick}
    >
      <span className="scroll-arrow__icon" aria-hidden="true">
        {direction === "down" ? "↓" : "↑"}
      </span>
    </button>
  );
}
