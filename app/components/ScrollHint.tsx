"use client";

import { useEffect, useState } from "react";

/** Points to what is below the opening screen, and bows out once the visitor
    starts scrolling. Clicking it goes there. */
export default function ScrollHint({ className }: { className: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(scrollY > 40);
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  const goDown = () => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("what-i-do")
      ?.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goDown}
      className={`flex h-11 cursor-pointer items-center gap-1.5 uppercase transition-[opacity,visibility,color] duration-300 hover:text-cv-select ${scrolled ? "invisible opacity-0" : ""} ${className}`}
    >
      Scroll
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="shrink-0 text-cv-select motion-safe:animate-[cv-nudge_1.8s_ease-in-out_infinite]"
      >
        <path d="M12 4v16M5 13l7 7 7-7" />
      </svg>
    </button>
  );
}
