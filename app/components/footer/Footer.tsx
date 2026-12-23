import type { ReactNode } from "react";
import LiquidLink from "../liquid/LiquidLink";
import { flatOutlines } from "../monogram/ribbon";
import PageLink from "./PageLink";

const EMAIL = "mailto:afolabitobi20@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/oluwatobiloba-afolabi-7b7a6718a/";

const WORK = [
  { label: "Divest", href: "/work/divest" },
  { label: "Cardplug", href: "/work/cardplug" },
  { label: "Viciad", href: "/work/viciad" },
  { label: "Bitcoin Transcripts", href: "/work/transcripts" },
  { label: "Zeus Wallet", href: "/work/zeus" },
];

const OUTLINES = flatOutlines();

function ArrowOut() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

/** The ribbon monogram as a construction drawing. */
function Blueprint({ className }: { className: string }) {
  return (
    <svg
      viewBox="120 100 800 836"
      aria-hidden
      className={`pointer-events-none fill-cv-bg stroke-cv-ink ${className}`}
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
  );
}

const LINK =
  "inline-flex min-h-9 items-center text-[15px] text-cv-body transition-colors hover:text-cv-select";

function Column({
  title,
  className,
  children,
}: {
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className="text-[13px] font-semibold text-cv-ink uppercase">
        {title}
      </h3>
      <ul className="mt-3">{children}</ul>
    </div>
  );
}

/** The end of the home and projects pages, clear of the fixed dock. */
export default function Footer() {
  return (
    <footer className="bg-cv-bg px-6 pb-[124px]">
      <div className="relative py-24 md:py-36">
        <Blueprint className="absolute inset-y-0 right-0 my-auto hidden h-[86%] max-w-[34vw] opacity-25 md:block" />
        <div className="relative">
          <p className="text-[13px] font-semibold text-cv-select uppercase">
            [Get in touch]
          </p>
          <h2 className="mt-6 font-display text-[clamp(min(2.25rem,10vw),5.4vw,7rem)] leading-[0.98] font-bold tracking-[-0.03em] text-cv-ink uppercase">
            Got a project in mind?
            <span className="block font-light text-cv-select">
              Let&rsquo;s build it.
            </span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] font-semibold">
            <a
              href={EMAIL}
              className="group flex h-12 items-center gap-2.5 rounded-[11px] bg-cv-select-fill px-6 text-white transition-opacity hover:opacity-90"
            >
              Email me
              <ArrowOut />
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="group flex h-12 items-center gap-2.5 text-cv-ink transition-colors hover:text-cv-select"
            >
              LinkedIn
              <ArrowOut />
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t border-cv-line py-14 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <p className="font-display text-[22px] leading-none font-bold tracking-[-0.02em] text-cv-ink">
            Afolabi Oluwatobiloba
          </p>
          <p className="mt-4 max-w-[300px] text-[15px] leading-[1.6] text-cv-body">
            Product designer and design engineer using Claude to build products
            and websites.
          </p>
        </div>
        <Column title="Pages" className="md:col-span-2">
          <li>
            <PageLink href="/" className={LINK}>
              Home
            </PageLink>
          </li>
          <li>
            <PageLink href="/projects" className={LINK}>
              Projects
            </PageLink>
          </li>
        </Column>
        <Column title="Work" className="md:col-span-3">
          {WORK.map(({ label, href }) => (
            <li key={href}>
              <LiquidLink href={href} className={LINK}>
                {label}
              </LiquidLink>
            </li>
          ))}
        </Column>
        <Column title="Contact" className="md:col-span-2">
          <li>
            <a href={EMAIL} className={LINK}>
              Email
            </a>
          </li>
          <li>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              className={LINK}
            >
              LinkedIn
            </a>
          </li>
        </Column>
      </div>

      <p className="border-t border-cv-line py-6 text-[14px] text-cv-dim">
        © 2026 Afolabi Oluwatobiloba. All rights reserved.
      </p>
    </footer>
  );
}
