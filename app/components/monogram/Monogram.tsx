"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flatOutlines, RIBBON } from "./ribbon";
import { MonogramScene } from "./scene";

const OUTLINES = flatOutlines();

/**
 * The spinning "TA", bent out of metal ribbon. Clicking it pauses the spin. Until the scene is
 * ready, or where WebGL is missing, it is the same two letters drawn flat.
 */
export default function Monogram({ className }: { className: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<MonogramScene | null>(null);
  const [paused, setPaused] = useState(false);

  // Before the first paint, so coming back to this page never flashes the flat one
  useLayoutEffect(() => {
    if (!canvas.current) return;
    const running = new MonogramScene(canvas.current, RIBBON, () =>
      frame.current?.setAttribute("data-ready", ""),
    );
    scene.current = running;

    // The loader hands its own TA over facing front, so wait for it like that
    const root = document.documentElement;
    const loading = () => root.hasAttribute("data-loading");
    const handover = new MutationObserver(() => {
      if (loading()) return;
      handover.disconnect();
      running.setPaused(false);
    });
    if (loading()) {
      running.setPaused(true);
      handover.observe(root, { attributeFilter: ["data-loading"] });
    }
    return () => {
      handover.disconnect();
      running.stop();
    };
  }, []);

  const toggle = () => {
    scene.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <div
      ref={frame}
      data-monogram
      className={`group relative aspect-[1.44] ${className}`}
    >
      <svg
        viewBox="-213 11 1464 1016"
        aria-hidden
        className="absolute inset-0 size-full text-cv-dim group-data-ready:hidden"
      >
        {OUTLINES.map((outline) => (
          <path key={outline} d={outline} fill="currentColor" />
        ))}
      </svg>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Spin the TA monogram" : "Pause the TA monogram"}
        className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-cv-select motion-reduce:hidden"
      />
    </div>
  );
}
