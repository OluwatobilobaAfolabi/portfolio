import type { ReactNode } from "react";
import LiquidLink from "./liquid/LiquidLink";
import Numbered from "./Numbered";

type WorkCardProps = {
  number: number;
  title: string;
  description: string;
  /** Left out while a project has no case study. */
  href?: string;
  media: ReactNode;
};

/**
 * A project: its artwork, then a numbered title in the home screen's type. In
 * two columns every title keeps room for two lines and the link sits at the
 * bottom, so the text lines up from card to card.
 */
export default function WorkCard({
  number,
  title,
  description,
  href,
  media,
}: WorkCardProps) {
  return (
    <article className="flex flex-col">
      {/* @container so each artwork keeps the proportions it was drawn at */}
      <div
        data-artwork
        className="@container relative aspect-[646/598] w-full overflow-hidden border border-solid border-cv-line"
      >
        {media}
      </div>

      <h2 className="mt-6 font-display text-[clamp(1.75rem,3.3vw,4rem)] leading-none font-bold tracking-[-0.03em] text-balance text-cv-ink uppercase md:min-h-[2lh]">
        {title}
        <Numbered>{number}</Numbered>
      </h2>
      <p className="mt-4 mb-2 max-w-[52ch] text-[17px] leading-[1.55] text-cv-body">
        {description}
      </p>
      {href && (
        <LiquidLink
          href={href}
          className="mt-auto flex h-11 w-fit items-center text-[14px] font-semibold text-cv-ink uppercase underline underline-offset-4 transition-colors hover:text-cv-select"
        >
          Read case study<span className="sr-only">: {title}</span>
        </LiquidLink>
      )}
    </article>
  );
}
