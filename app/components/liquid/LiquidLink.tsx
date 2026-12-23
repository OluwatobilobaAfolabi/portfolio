"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { innerBox, paintArtwork, paintPoster, paintTitle } from "./paint";
import { POSTERS, TITLES } from "./posters";
import { flowInto, warmUp } from "./transition";

const prefersStillness = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The thumbnail of the project card a link sits in, if it sits in one. */
const findArtwork = (link: HTMLElement | null) =>
  link?.closest("article")?.querySelector<HTMLElement>("[data-artwork]");

/**
 * A link that opens through liquid. In a project card it melts the card's own
 * artwork; anywhere else, the project's poster or the page's title. With
 * reduced motion, or on the page it points to, it is an ordinary link.
 */
export default function LiquidLink({
  href,
  className,
  label,
  current,
  children,
}: {
  href: string;
  className: string;
  /** The accessible name, where the text alone is not enough. */
  label?: string;
  /** Whether this is the page being viewed. */
  current?: boolean;
  children: ReactNode;
}) {
  const router = useRouter();
  const link = useRef<HTMLAnchorElement>(null);
  const image = useRef<HTMLImageElement | null>(null);

  const poster = POSTERS[href];
  const title = TITLES[href];

  // Everything slow happens as the link comes into view, so the click itself
  // has nothing to wait for
  useEffect(() => {
    if (!link.current) return;
    let timer: ReturnType<typeof setTimeout>;
    const prepare = () => {
      if (prefersStillness()) return;
      warmUp();
      if (!poster || findArtwork(link.current)) return;
      image.current = new Image();
      image.current.src = poster.src;
      image.current.decode().catch(() => {});
    };
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sight.disconnect();
        timer = setTimeout(prepare, 300);
      },
      { rootMargin: "300px" },
    );
    sight.observe(link.current);
    return () => {
      sight.disconnect();
      clearTimeout(timer);
    };
  }, [poster]);

  const flow = (event: { preventDefault: () => void }) => {
    if (current || prefersStillness()) return;

    const artwork = findArtwork(link.current);
    const source = artwork ?? link.current;
    if (!source) return;

    const picture = artwork
      ? paintArtwork(artwork)
      : poster && image.current
        ? paintPoster(image.current, poster.background)
        : title
          ? paintTitle(title)
          : null;
    if (!picture) return;

    event.preventDefault();
    const from = artwork ? innerBox(artwork) : source.getBoundingClientRect();
    flowInto(picture, from, () => router.push(href));
  };

  return (
    // onNavigate leaves new-tab and modified clicks to the browser
    <Link
      ref={link}
      href={href}
      onNavigate={flow}
      className={className}
      aria-label={label}
      aria-current={current ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
