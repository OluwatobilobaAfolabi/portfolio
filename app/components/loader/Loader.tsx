"use client";

import { useEffect, useRef } from "react";
import { flatOutlines, RIBBON } from "../monogram/ribbon";
import { MonogramScene } from "../monogram/scene";

const COUNT = 2000; // ms
const SCROLL = 1100; // ms
const LONGEST_WAIT = 4000; // for fonts and images, before opening anyway

const OUTLINES = flatOutlines(true);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const pageLoaded = () =>
  new Promise<unknown>((done) => {
    if (document.readyState === "complete") done(null);
    else addEventListener("load", done, { once: true });
  });

/**
 * The opening of every full page load: a count to 100 while a line
 * drawing of the TA turns to metal. Then the screen scrolls away and brings the
 * page up from below; on the home page the TA goes to its place in the hero. Shown only while <html>
 * carries `data-loading`, which the gate script in the layout sets.
 */
export default function Loader() {
  const screen = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLParagraphElement>(null);
  const monogram = useRef<HTMLDivElement>(null);
  const metal = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-loading")) return;
    root.setAttribute("data-loader-running", "");

    let stopped = false;
    let frame = 0;
    const playing: Animation[] = [];
    const play = (
      element: HTMLElement | null,
      from: string,
      to: string,
      duration: number,
      easing: string,
    ) => {
      const animation = element!.animate(
        [{ transform: from }, { transform: to }],
        { duration, easing, fill: to === "none" ? "none" : "forwards" },
      );
      playing.push(animation);
      return animation.finished;
    };

    // Without WebGL it stays a drawing
    let cast = false;
    const scene = new MonogramScene(
      metal.current!,
      RIBBON,
      () => (cast = true),
    );
    scene.setPaused(true);

    let ready = false;
    Promise.race([
      Promise.all([document.fonts.ready, pageLoaded()]),
      wait(LONGEST_WAIT),
    ]).then(() => (ready = true));

    const counted = new Promise<void>((done) => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(Math.max(now - start, 0) / COUNT, 1);
        const eased = 1 - (1 - t) ** 2.4;
        const shown = Math.min(Math.round(eased * 100), ready ? 100 : 99);
        count.current!.textContent = `${shown}%`;
        // Slower to start than the count, so the drawing is seen first
        const turned = Math.min(t * t * (3 - 2 * t), ready ? 1 : 0.99);
        if (cast) monogram.current!.style.setProperty("--metal", `${turned}`);
        if (t === 1 && ready) done();
        else frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    const run = async () => {
      await counted;
      await wait(180);
      if (stopped) return;
      const away = "cubic-bezier(0.7, 0, 0.84, 0)";
      await play(count.current, "none", "translateY(-110%)", 320, away);
      root.removeAttribute("data-loader-running");
      root.setAttribute("data-loading", "open");
      // The page follows the screen up from below, like one long scroll
      const scroll = "cubic-bezier(0.76, 0, 0.24, 1)";
      const here = monogram.current!.getBoundingClientRect();
      const hero = document
        .querySelector("main [data-monogram]")
        ?.getBoundingClientRect();
      const place = hero
        ? `translate(${hero.left - here.left}px, ${hero.top - here.top}px)`
        : `translateY(${-innerHeight}px)`;
      const page = document.querySelectorAll<HTMLElement>("main, footer");
      const arrivals = [...page].map((part) =>
        play(part, `translateY(${innerHeight}px)`, "none", SCROLL, scroll),
      );
      await Promise.all([
        play(screen.current, "none", "translateY(-100%)", SCROLL, scroll),
        play(monogram.current, "none", place, SCROLL, scroll),
        ...arrivals,
      ]);
      root.removeAttribute("data-loading");
      scene.stop();
      metal
        .current!.getContext("webgl")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
    };
    // Cancelling an animation rejects its promise; there is nothing left to do
    run().catch(() => {});

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      scene.stop();
      playing.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <div
      aria-hidden
      className="cv-loader fixed inset-0 z-[1000] overflow-hidden font-display text-cv-ink"
    >
      <div ref={screen} className="absolute inset-0 bg-cv-bg">
        <div className="absolute right-6 bottom-6 overflow-hidden">
          <p
            ref={count}
            className="pr-[0.06em] text-[min(clamp(5.5rem,15vw,15rem),28svh)] leading-none font-bold tracking-[-0.04em] tabular-nums"
          >
            0%
          </p>
        </div>
      </div>
      {/* The size of the one in the hero, which it becomes */}
      <div
        ref={monogram}
        className="absolute inset-0 m-auto aspect-[1.44] h-[min(27svh,62vw)] md:h-[min(42svh,34vw,540px)]"
      >
        <svg
          viewBox="-213 11 1464 1016"
          className="cv-loader-lines absolute inset-0 size-full fill-cv-bg stroke-cv-ink opacity-30"
        >
          {OUTLINES.map((outline) => (
            <path
              key={outline}
              d={outline}
              strokeWidth="1"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <canvas
          ref={metal}
          className="cv-loader-metal absolute inset-0 size-full"
        />
      </div>
    </div>
  );
}
