import type { ReactNode } from "react";
import Image from "next/image";

/*
 * The case-study layout, shared by every case study: a two-column intro,
 * full-width bands, statement headings and framed screens.
 *
 * Colours come from the `cs-*` tokens in globals.css, which follow the site
 * theme. `CaseStudy dark` pins them to their dark values, which Divest uses.
 */

const DISPLAY = "font-display font-semibold text-balance";
export const H2_CLASS = `${DISPLAY} text-[clamp(34px,4vw,54px)] leading-[1.06] tracking-[-0.025em]`;

const CONTAINER = "mx-auto w-full max-w-[1280px] px-6 md:px-10";
const TWO_UP = "grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))]";

export function CaseStudy({
  dark = false,
  children,
}: {
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <main
      id="top"
      className={`${
        dark ? "cs-dark " : ""
      }overflow-hidden bg-cs-bg text-[18px] leading-[1.6] text-cs-ink`}
    >
      {children}
    </main>
  );
}

/**
 * A full-width strip. `className` lays out the centred column inside it;
 * `band` colours the strip itself.
 */
export function Band({
  band = "",
  className = "",
  children,
}: {
  band?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={band}>
      <div className={`${CONTAINER} ${className}`}>{children}</div>
    </section>
  );
}

/** Two equal columns, centred on each other: usually a picture and its text. */
export function SplitBand({
  band,
  padding = "py-[76px]",
  children,
}: {
  band?: string;
  padding?: string;
  children: ReactNode;
}) {
  return (
    <Band band={band} className={`${TWO_UP} items-center gap-16 ${padding}`}>
      {children}
    </Band>
  );
}

/** A heading on the left with its copy on the right. */
export function HeadingRow({
  title,
  children,
  className = "",
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${TWO_UP} gap-x-16 gap-y-8 ${className}`}>
      <H2>{title}</H2>
      {children}
    </div>
  );
}

export function Intro({
  eyebrow,
  title,
  children,
  media,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  media: ReactNode;
}) {
  return (
    <Band className="grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-12 pt-[72px] pb-[88px]">
      <div className="flex flex-col gap-7">
        <p className="font-medium text-cs-body">{eyebrow}</p>
        <H1>{title}</H1>
        <p className="max-w-[34em] text-[21px] leading-[1.5] text-pretty text-cs-body">
          {children}
        </p>
      </div>
      {media}
    </Band>
  );
}

export function H1({ children }: { children: ReactNode }) {
  return (
    <h1
      className={`${DISPLAY} text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.03em]`}
    >
      {children}
    </h1>
  );
}

export function H2({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={`${H2_CLASS} ${className}`}>{children}</h2>;
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3
      className={`${DISPLAY} text-[32px] leading-[1.15] tracking-[-0.015em]`}
    >
      {children}
    </h3>
  );
}

/** Body copy. `large` is the 20px size used beside pictures. */
export function Copy({
  children,
  large = false,
  className = "text-cs-body",
}: {
  children: ReactNode;
  large?: boolean;
  className?: string;
}) {
  return (
    <p className={`text-pretty ${large ? "text-[20px] " : ""}${className}`}>
      {children}
    </p>
  );
}

/** The band of figures and role notes under an intro. */
export function Facts({
  stats = [],
  notes,
}: {
  stats?: { value: string; label: string }[];
  notes: { title: string; copy: string }[];
}) {
  return (
    <Band
      band="bg-cs-band"
      className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-x-14 gap-y-11 py-14"
    >
      {stats.map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
      {notes.map(({ title, copy }) => (
        <div key={title} className="flex flex-col gap-2">
          <h2 className="font-semibold">{title}</h2>
          <Copy>{copy}</Copy>
        </div>
      ))}
    </Band>
  );
}

export function Stat({
  value,
  label,
  labelClass,
}: {
  value: string;
  label: string;
  labelClass?: string;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className={`${DISPLAY} text-[60px] leading-none tracking-[-0.03em]`}>
        {value}
      </p>
      <Copy className={labelClass}>{label}</Copy>
    </div>
  );
}

/** Short titled notes in columns. */
export function Points({
  items,
  copyClass,
}: {
  items: { title: string; copy: string }[];
  copyClass?: string;
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-8">
      {items.map(({ title, copy }) => (
        <div key={title} className="flex flex-col gap-2">
          <h3 className="text-[20px] font-semibold">{title}</h3>
          <Copy className={copyClass}>{copy}</Copy>
        </div>
      ))}
    </div>
  );
}

/** A list with a rule between every line. */
export function RuledList({
  items,
  line = "border-cs-line",
}: {
  items: string[];
  line?: string;
}) {
  return (
    <ul className={`flex flex-col border-b ${line}`}>
      {items.map((item) => (
        <li key={item} className={`border-t py-[18px] ${line}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * A captioned tile holding one phone. The default tile is a cs-band grey;
 * `surface` recolours it.
 */
export function PhoneTile({
  caption,
  surface = "bg-cs-band text-cs-body",
  children,
}: {
  caption: string;
  surface?: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={`flex flex-col items-center gap-4 rounded-[28px] px-5 pt-6 pb-[18px] ${surface}`}
    >
      <div className="w-full max-w-[240px]">{children}</div>
      <figcaption className="text-center text-[16px] font-medium">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Tiles that sit side by side while each can keep 220px. */
export function TileRow({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
      {children}
    </div>
  );
}

/** A screenshot with a hairline edge, so light and dark captures both hold. */
export function Shot({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 1024px) calc(100vw - 3rem), 600px",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={`h-auto w-full rounded-[20px] border border-cs-line ${className}`}
    />
  );
}

/** The last section. Its bottom padding clears the fixed dock. */
export function Closing({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Band className="flex flex-col gap-14 pt-[76px] pb-[136px]">
      <H2 className="max-w-[16em]">{title}</H2>
      <div className={`${TWO_UP} gap-x-16 gap-y-10`}>{children}</div>
    </Band>
  );
}
