"use client";

import { usePathname } from "next/navigation";
import { DIVIDER, DOCK, TOOL_ACTIVE, TOOL_IDLE } from "./dock";
import LiquidLink from "./liquid/LiquidLink";
import ThemeToggle from "./ThemeToggle";

/*
 * The dock on the home and projects pages: navigation, then the dark-mode
 * switch. The page being viewed takes the selected fill.
 */
export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={DOCK}>
      <LiquidLink
        href="/"
        label="Home"
        current={pathname === "/"}
        className={pathname === "/" ? TOOL_ACTIVE : TOOL_IDLE}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
          className="shrink-0"
        >
          <path d="M4 3l14 7-6 2-2 6z" />
        </svg>
        <span className="hidden sm:inline">Home</span>
      </LiquidLink>

      <LiquidLink
        href="/projects"
        label="Projects"
        current={pathname === "/projects"}
        className={pathname === "/projects" ? TOOL_ACTIVE : TOOL_IDLE}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
          className="shrink-0"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
        <span className="hidden sm:inline">Projects</span>
      </LiquidLink>

      <span aria-hidden className={DIVIDER} />

      <a
        href="mailto:afolabitobi20@gmail.com"
        className={TOOL_IDLE}
        aria-label="Email Afolabi"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
          className="shrink-0"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
        <span className="hidden sm:inline">Email</span>
      </a>

      <span aria-hidden className={DIVIDER} />

      <ThemeToggle />
    </nav>
  );
}
