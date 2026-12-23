"use client";

import { useEffect, useRef, useState } from "react";
import { Figtree } from "next/font/google";
import Image from "next/image";
import { HeroLoop } from "./hero-loop";

/* The typeface of viciad.org, for the words inside the animation. */
const figtree = Figtree({ subsets: ["latin"], display: "swap" });

const LAYER = "absolute inset-0 block size-full";

const CAPTIONS = [
  {
    lines: ["From feasibility", "to final commissioning."],
    place: "left-[4.7%] w-[22%]",
  },
  {
    lines: ["Independent advice.", "Quality-assured delivery."],
    place: "right-[4.7%] w-[22%] text-right",
  },
  { lines: ["Completed on time,", "by design."], place: "left-[4.7%] w-[30%]" },
];

/**
 * The homepage opening of viciad.org, played on a loop: the loader, the tower
 * drawn in line, then the photograph and the finished page. Without scripts,
 * or with reduced motion, it is a still of the finished page.
 *
 * It renders two siblings, the stage and its pause button, so the button can
 * sit on the stage or outside a device frame. The parent must be positioned.
 * Type scales with the stage, not the window.
 */
export default function ViciadMotion({
  className,
  buttonClassName,
  sizes,
  priority = false,
}: {
  /** The stage's shape and edge. */
  className: string;
  /** The pause button's place and colours. */
  buttonClassName: string;
  sizes: string;
  priority?: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const loop = useRef<HeroLoop | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!stage.current) return;
    const running = new HeroLoop(stage.current, figtree.style.fontFamily);
    loop.current = running;
    return () => running.stop();
  }, []);

  const toggle = () => {
    loop.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <>
      <div
        ref={stage}
        className={`${figtree.className} @container relative w-full overflow-hidden bg-[#0A0A0A] text-white ${className}`}
      >
        <div className="absolute top-0 left-0 aspect-[1374/859] w-full">
          <Image
            src="/assets/viciad/tower-lines.webp"
            alt=""
            fill
            sizes={sizes}
            className="object-cover"
          />
          <Image
            data-photo
            src="/assets/viciad/tower-photo.webp"
            alt=""
            fill
            loading={priority ? "eager" : "lazy"}
            sizes={sizes}
            className="object-cover"
          />
          <canvas data-tower aria-hidden className={`${LAYER} opacity-0`} />
          <Image
            data-flash
            src="/assets/viciad/tower-lines.webp"
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 mix-blend-screen"
          />
          <canvas data-labels aria-hidden className={`${LAYER} opacity-0`} />
          <Image
            data-hero
            src="/assets/viciad/home.webp"
            alt="The new VICIAD homepage: a tower under construction with the headline Engineering That Holds. Construction That Lasts."
            fill
            priority={priority}
            sizes={sizes}
          />
        </div>

        {CAPTIONS.map(({ lines, place }, i) => (
          <div
            key={lines[0]}
            data-caption
            aria-hidden
            className={`absolute top-[34%] opacity-0 ${place}`}
          >
            <p className="text-[clamp(7px,1cqw,12px)] tracking-[0.2em] text-[#A66BCB]">
              0{i + 1}
            </p>
            <p className="mt-[0.5em] text-[clamp(11px,3cqw,36px)] leading-[1.1] font-semibold tracking-[-0.02em]">
              {lines[0]}
              <br />
              {lines[1]}
            </p>
          </div>
        ))}

        <div
          data-loader
          aria-hidden
          className="absolute -inset-0.5 flex items-center justify-center bg-[#0A0A0A] opacity-0"
        >
          <div data-mark className="flex w-[66%] flex-col gap-[clamp(8px,2cqw,24px)]">
            <div className="relative aspect-[136.28/24] w-full">
              <canvas data-dots className={LAYER} />
            </div>
            <div className="flex justify-between text-[clamp(7px,1cqw,12px)] leading-[1.5] tracking-[0.2em] text-white/40 tabular-nums">
              <span>LOADING</span>
              <span data-count className="text-white/70">
                100%
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play animation" : "Pause animation"}
        className={`absolute flex size-11 cursor-pointer items-center justify-center rounded-full outline-offset-[3px] focus-visible:outline-3 motion-reduce:hidden ${buttonClassName}`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
          <path
            d={paused ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zM9.5 2H13v12H9.5z"}
          />
        </svg>
      </button>
    </>
  );
}
