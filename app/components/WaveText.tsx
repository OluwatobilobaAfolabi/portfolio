"use client";

import { useEffect, useRef, useState } from "react";

const SERVICES = [
  "Product design",
  "Design engineering",
  "Logo",
  "Branding",
  "Dashboards",
  "Mobile apps",
  "Websites",
];

/* Everything is in ems of the canvas's own font size, so it scales as one. */
const WAVELENGTH = 9.6;
const AMPLITUDE = 0.72;
const TRACKING = 0.015;
const GAP = 0.95; // from a word to the star either side of it
const SPEED = 0.85; // ems a second
const STAR_TURN = 9; // seconds
/** The most one frame may move things on, so a slow frame is never a jump. */
const LONGEST_FRAME = 1 / 30;

type Mark = { at: number; char: string | null };

/** The words as marks along a line, `char` null for a star. */
function layOut(ctx: CanvasRenderingContext2D) {
  const marks: Mark[] = [];
  let end = 0;
  for (const service of SERVICES) {
    const word = service.toUpperCase();
    for (let i = 0; i < word.length; i++) {
      // Measured with what comes before it, which keeps the kerning
      const right = ctx.measureText(word.slice(0, i + 1)).width / 100;
      const width = ctx.measureText(word[i]).width / 100;
      if (word[i] !== " ")
        marks.push({
          at: end + right - width / 2 + i * TRACKING,
          char: word[i],
        });
    }
    end += ctx.measureText(word).width / 100 + (word.length - 1) * TRACKING;
    marks.push({ at: end + GAP, char: null });
    end += GAP * 2;
  }
  return { marks, length: end };
}

/** Finds the point a given distance along the wave, so letters stay evenly
    spaced on the slopes as well as at the crests. */
function measureWave() {
  const STEPS = 256;
  const height = (x: number) =>
    -AMPLITUDE * Math.sin((x / WAVELENGTH) * Math.PI * 2);
  const distances = [0];
  const step = WAVELENGTH / STEPS;
  for (let i = 1; i <= STEPS; i++) {
    const rise = height(i * step) - height((i - 1) * step);
    distances.push(distances[i - 1] + Math.hypot(step, rise));
  }
  const length = distances[STEPS];

  return (distance: number) => {
    const waves = Math.floor(distance / length);
    const rest = distance - waves * length;
    let low = 0;
    let high = STEPS;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (distances[middle] <= rest) low = middle;
      else high = middle;
    }
    const part = (rest - distances[low]) / (distances[high] - distances[low]);
    const x = (low + part) * step;
    const slope =
      ((-AMPLITUDE * Math.PI * 2) / WAVELENGTH) *
      Math.cos((x / WAVELENGTH) * Math.PI * 2);
    return { x: x + waves * WAVELENGTH, y: height(x), angle: Math.atan(slope) };
  };
}

/** Draws the wave and keeps it moving while it is on screen. */
function startWave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const pointAt = measureWave();
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let size = 0;
  let width = 0;
  let height = 0;
  let font = "";
  let ink = "";
  let accent = "";
  let line = { marks: [] as Mark[], length: 1 };

  let moved = 0;
  let clock = 0;
  let boost = 0;
  let last = 0;
  let lastScroll = scrollY;
  let frame = 0;
  let paused = false;
  let visible = false;

  const draw = () => {
    if (!size) return;
    const ratio = canvas.width / width;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.setTransform(ratio * size, 0, 0, ratio * size, 0, (ratio * height) / 2);

    // The dotted line the words ride on
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.28;
    const across = width / size;
    for (let at = 0; ; at += 0.13) {
      const { x, y, angle } = pointAt(at);
      if (x > across + 1) break;
      ctx.fillRect(
        x - Math.sin(angle) * 0.48,
        y + Math.cos(angle) * 0.48,
        0.016,
        0.016,
      );
    }
    ctx.globalAlpha = 1;

    // Set at 100px and scaled down, as browsers round very small type
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.lineCap = "round";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 0.055;
    const first = -(moved % line.length) - line.length;
    for (let start = first; ; start += line.length) {
      if (pointAt(start).x > across + 1) break;
      for (const { at, char } of line.marks) {
        const { x, y, angle } = pointAt(start + at);
        if (x < -1 || x > across + 1) continue;
        ctx.save();
        ctx.translate(x, y);
        if (char) {
          ctx.rotate(angle);
          ctx.scale(0.01, 0.01);
          // Capitals stand 0.7em tall, so this centres them on the wave
          ctx.fillText(char, 0, 35);
        } else {
          ctx.rotate((clock / STAR_TURN) * Math.PI * 2);
          ctx.beginPath();
          for (let i = 0; i < 4; i++) {
            const turn = (i * Math.PI) / 4;
            const [dx, dy] = [Math.cos(turn) * 0.27, Math.sin(turn) * 0.27];
            ctx.moveTo(-dx, -dy);
            ctx.lineTo(dx, dy);
          }
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  };

  const tick = (now: number) => {
    const passed = Math.min((now - last) / 1000, LONGEST_FRAME);
    last = now;
    // Scrolling hurries the words along, then they settle back
    const scrolled = Math.abs(scrollY - lastScroll) / size;
    lastScroll = scrollY;
    const push = passed ? Math.min((scrolled / passed) * 0.35, 6) : 0;
    boost += (push - boost) * (1 - Math.exp(-passed * 5));
    moved += (SPEED + boost) * passed;
    clock += passed;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    if (visible && !paused && !still.matches) {
      last = performance.now();
      lastScroll = scrollY;
      frame = requestAnimationFrame(tick);
    } else draw();
  };

  const restyle = () => {
    const style = getComputedStyle(canvas);
    ink = style.color;
    accent = style.getPropertyValue("--color-cv-select");
    size = parseFloat(style.fontSize);
    font = `${style.fontWeight} 100px ${style.fontFamily}`;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.font = font;
    line = layOut(ctx);
    draw();
  };

  const resizes = new ResizeObserver(restyle);
  resizes.observe(canvas);
  const themes = new MutationObserver(restyle);
  themes.observe(document.documentElement, { attributeFilter: ["class"] });
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  sight.observe(canvas);
  still.addEventListener("change", update);
  // Letters are measured, so again once the real typeface is in
  let stopped = false;
  document.fonts.ready.then(() => !stopped && restyle());

  return {
    setPaused(value: boolean) {
      paused = value;
      update();
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      resizes.disconnect();
      themes.disconnect();
      sight.disconnect();
      still.removeEventListener("change", update);
    },
  };
}

/** The small plus where two hairlines meet. */
function Cross({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute size-[13px] text-cv-dim ${className}`}
    >
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  );
}

/**
 * What Afolabi does, flowing along a wave. Clicking it pauses the words, and
 * with reduced motion they stay put.
 */
export default function WaveText() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wave = useRef<ReturnType<typeof startWave> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    const started = startWave(canvas.current);
    wave.current = started;
    return () => started.stop();
  }, []);

  const toggle = () => {
    wave.current?.setPaused(!paused);
    setPaused(!paused);
  };

  return (
    <section
      id="what-i-do"
      aria-label="What I do"
      className="relative border-y border-cv-line"
    >
      <span aria-hidden className="absolute inset-y-0 left-6 w-px bg-cv-line" />
      <span
        aria-hidden
        className="absolute inset-y-0 right-6 w-px bg-cv-line"
      />
      <ul className="sr-only">
        {SERVICES.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
      <canvas
        ref={canvas}
        aria-hidden
        className="relative block h-[3.7em] w-full mask-x-from-90% font-display text-[clamp(2.75rem,5vw,6.5rem)] font-bold text-cv-ink"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Move the words" : "Pause the moving words"}
        className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cv-select motion-reduce:hidden"
      />
      <Cross className="bottom-[-7px] left-[18px]" />
      <Cross className="right-[18px] bottom-[-7px]" />
    </section>
  );
}
