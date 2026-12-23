import type { ReactNode } from "react";
import LiquidLink from "./liquid/LiquidLink";
import Monogram from "./monogram/Monogram";
import Numbered from "./Numbered";
import ScrollHint from "./ScrollHint";

function Note({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <p className="text-center text-[13px] leading-[1.4] font-semibold text-cv-ink uppercase">
      <span aria-hidden className="block text-cv-select">
        [{tag}]
      </span>
      {children}
    </p>
  );
}

/** A project named in the statement: light type, underlined, with its number on
    the projects page. */
function Work({
  href,
  number,
  children,
}: {
  href: string;
  number: number;
  children: ReactNode;
}) {
  return (
    <LiquidLink
      href={href}
      className="font-light text-cv-select transition-opacity hover:opacity-75"
    >
      <span className="underline decoration-[0.05em] underline-offset-[0.1em]">
        {children}
      </span>
      <Numbered>{number}</Numbered>
    </LiquidLink>
  );
}

/**
 * The home screen: a monogram between two notes, over a statement that fills
 * the width. It takes one full screen, less the room the fixed dock needs.
 */
export default function StatementHero() {
  return (
    <section className="relative flex min-h-svh flex-col bg-cv-bg px-6 pt-[min(4svh,2.5rem)] pb-[112px]">
      <div className="grid flex-1 grid-cols-2 items-center gap-x-6 gap-y-5 pb-[min(4svh,2.5rem)] md:grid-cols-[1fr_auto_1fr]">
        <div className="col-span-2 flex justify-center md:order-2 md:col-span-1">
          <Monogram className="h-[min(27svh,62vw)] md:h-[min(42svh,34vw,540px)]" />
        </div>
        <div className="md:order-1">
          <Note tag="TA">
            Afolabi
            <br />
            Oluwatobiloba
          </Note>
        </div>
        <div className="md:order-3">
          <Note tag="5">
            Years across
            <br />
            web and mobile
          </Note>
        </div>
      </div>

      <h1 className="font-display text-[clamp(min(1.875rem,8vw),min(4.9vw,8.4svh),7rem)] leading-[0.98] font-bold tracking-[-0.03em] text-balance text-cv-ink uppercase">
        Hey, I&rsquo;m{" "}
        <span className="font-light text-cv-select">Afolabi</span>, a product
        designer and design engineer using Claude to build. Lately,
        that&rsquo;s{" "}
        <span className="whitespace-nowrap">
          <Work href="/work/divest" number={1}>
            Divest
          </Work>
          .
        </span>
      </h1>

      {/* Beside the dock where there is room, above it where there isn't */}
      <div className="mt-6 flex items-center justify-between max-[359px]:mt-2 text-[13px] font-semibold text-cv-ink uppercase xl:absolute xl:inset-x-6 xl:bottom-[35px] xl:mt-0">
        <a
          href="https://www.linkedin.com/in/oluwatobiloba-afolabi-7b7a6718a/"
          target="_blank"
          rel="noreferrer"
          className="flex h-11 items-center underline underline-offset-4 hover:text-cv-select"
        >
          LinkedIn
        </a>
        {/* The dock covers the middle of the row on wide screens */}
        <ScrollHint className="xl:absolute xl:right-0 xl:bottom-full" />
        <span>©2026</span>
      </div>
    </section>
  );
}
