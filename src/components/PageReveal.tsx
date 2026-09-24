"use client";

import { useState } from "react";

export function PageReveal() {
  const [isFinished, setIsFinished] = useState(false);

  return (
    <div
      className={`page-reveal${isFinished ? " is-finished" : ""}`}
      onAnimationEnd={() => setIsFinished(true)}
      aria-hidden="true"
    >
      <div className="reveal-panel" />
      <div className="reveal-panel" />
      <div className="reveal-panel" />
      <div className="reveal-panel" />
      <div className="reveal-panel" />
    </div>
  );
}
