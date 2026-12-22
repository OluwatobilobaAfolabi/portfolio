import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyNav from "@/app/components/case-study/CaseStudyNav";
import {
  Band,
  CaseStudy,
  Closing,
  Copy,
  H2,
  HeadingRow,
  Intro,
  Points,
  RuledList,
  Shot,
  SplitBand,
} from "@/app/components/case-study/sections";

export const metadata: Metadata = {
  title: "Bitcoin Transcripts 2.0 — Afolabi Oluwatobiloba",
  description:
    "Redesigning Bitcoin Transcripts: unlocking the knowledge in bitcoin talks and making it searchable and accessible to everyone.",
};

const OLD_SITE_NEEDS = [
  "Modernised design",
  "Improved discoverability of transcripts",
  "Cleaned up information architecture",
  "Upgraded typography",
  "Refined metadata",
];

/*
 * The tablet frames, cropped from Figma's 2x render. Radius is the bezel's 49px
 * over each frame's size, so the white export corners clip away at any width.
 */
const DEVICES = [
  { h: 880, alt: "Final design: the Categories page with an A–Z jump list" },
  { h: 881, alt: "Final design: a source page listing its transcripts" },
  {
    h: 1023,
    alt: "Final design: a transcript with a table of contents and collapsible details",
    wide: true,
  },
];

const IMPROVEMENTS = [
  {
    title: "Taming cognitive load",
    copy: "The legacy design confronted users with a monolithic wall of 178 undifferentiated text tags and an unbroken, pipe-separated index. The new layout introduces an interactive A-Z jump grid and encapsulated category cards with explicit count indicators, transforming a visual chore into quick, scannable wayfinding.",
  },
  {
    title: "Eradicating scroll fatigue",
    copy: "Previously, discovering a topic required tedious vertical scrolling through a single, rigid column. The introduction of a persistent right-hand Table of Contents allows users to instantly bypass noise and jump directly to relevant sections of the text.",
  },
  {
    title: "Prioritizing content engagement",
    copy: "The new interface features a strategic “Hide Details” toggle that collapses the administrative metadata panel. This UI choice pulls the core transcript text directly above the fold, immediately reducing time-to-value for the reader.",
  },
];

export default function TranscriptsCaseStudy() {
  return (
    <>
      <CaseStudy>
        <Intro
          eyebrow="Bitcoin Transcripts 2.0"
          title="Making bitcoin talks easy to search and read"
          media={
            <div className="@container flex aspect-[646/598] w-full max-w-[610px] items-center justify-center justify-self-center rounded-[28px] bg-cs-band">
              <div className="flex items-center gap-[1.6cqw]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/bitcoin-circle.svg"
                  alt=""
                  width={129}
                  height={129}
                  className="block size-[18cqw] shrink-0"
                />
                <span className="font-logo text-[12.8cqw] leading-[normal] font-bold whitespace-nowrap italic">
                  Transcripts
                </span>
              </div>
            </div>
          }
        >
          Bitcoin’s technical lore is often shared in videos, presentations,
          meetups, and podcast episodes. Bitcoin Transcripts aims to unlock the
          wisdom from those talks and make it accessible to everyone.
        </Intro>

        {/* Why it matters */}
        <SplitBand band="bg-cs-band">
          <Image
            src="/assets/transcripts/photo.webp"
            alt="A developer's desk: code on two monitors and a phone playing a podcast"
            width={2499}
            height={1601}
            sizes="(max-width: 1024px) calc(100vw - 3rem), 600px"
            className="h-auto w-full rounded-[28px]"
          />
          <div className="flex flex-col gap-6">
            <H2>Miss the talk, and you might never know what you missed</H2>
            <Copy large>
              Absorbing that knowledge isn’t always easy, especially if you
              missed a live talk or don’t have hours to watch recordings.
            </Copy>
          </div>
        </SplitBand>

        {/* Problem and solution */}
        <Band className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-16 py-[76px]">
          <div className="flex flex-col gap-6">
            <H2>The problem: knowledge trapped in recordings</H2>
            <Copy>
              A huge amount of bitcoin’s knowledge and history has been trapped
              in audio/video recordings. While these talks and podcasts are full
              of valuable insights, they’re not very accessible. There’s no way
              to quickly search a video or skim it for a specific detail.
            </Copy>
            <Copy>
              In the past, a few dedicated individuals (like bitcoin developer
              Bryan Bishop, who transcribed hundreds of talks by hand) tried to
              solve this by manually writing transcripts, but it’s
              time-consuming. As a result, most events never get transcribed.
            </Copy>
          </div>
          <div className="flex flex-col gap-6">
            <H2>The solution: AI transcribes, people polish</H2>
            <Copy>
              Bitcoin Transcripts tackles this by combining automation and
              community effort. We use speech-to-text AI to automatically
              transcribe bitcoin talks, and then we rely on human reviewers from
              the community to fix errors and polish the text.
            </Copy>
          </div>
        </Band>

        {/* The old site */}
        <SplitBand band="bg-cs-band">
          <div className="relative aspect-[1103/1100] w-full overflow-hidden rounded-[20px] border border-cs-line bg-white">
            <Image
              src="/assets/transcripts/old-site.webp"
              alt="The previous Bitcoin Transcripts site: a sidebar of sources and a Tags page listing every category as plain text"
              fill
              sizes="(max-width: 1024px) calc(100vw - 3rem), 600px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-7">
            <H2>The old site needed five changes</H2>
            <Copy large>
              This version of Bitcoin Transcripts is a redesign of an older
              version of the product. We knew the old site needed the following.
            </Copy>
            <RuledList items={OLD_SITE_NEEDS} />
          </div>
        </SplitBand>

        {/* Iterations */}
        <Band className="flex flex-col gap-16 py-[76px]">
          <HeadingRow title="We iterated a lot to make it easy to navigate">
            <div className="flex flex-col gap-5">
              <Copy large>
                We really wanted to present the best interface for users, one
                that makes navigation and interaction with the product really
                easy. These are a few screenshots that show how much work went
                into iterations.
              </Copy>
              <Copy large>
                We put the new product through testing with users as we built it
                to ensure an agile and iterative creation process.
              </Copy>
            </div>
          </HeadingRow>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Shot
              src="/assets/transcripts/iteration-1.webp"
              alt="Iterations of the search filters and individual transcript pages on the Figma canvas"
              width={2436}
              height={1279}
            />
            <Shot
              src="/assets/transcripts/iteration-2.webp"
              alt="Iterations of the transcript page layout on the Figma canvas"
              width={2436}
              height={1042}
            />
          </div>
        </Band>

        {/* Final design */}
        <Band band="bg-cs-band" className="flex flex-col gap-16 py-[76px]">
          <H2 className="max-w-[15em]">
            The final design: browse, find a source, start reading
          </H2>
          <div className="grid gap-6 lg:grid-cols-2">
            {DEVICES.map(({ h, alt, wide }, i) => (
              <Image
                key={alt}
                src={`/assets/transcripts/device-${i + 1}.webp`}
                alt={alt}
                width={1091}
                height={h}
                sizes={
                  wide
                    ? "(max-width: 1280px) calc(100vw - 3rem), 1200px"
                    : "(max-width: 1023px) calc(100vw - 3rem), 588px"
                }
                className={`device-shot h-auto w-full ${wide ? "lg:col-span-2" : ""}`}
                style={{
                  borderRadius: `${((49 / 1091) * 100).toFixed(3)}% / ${((49 / h) * 100).toFixed(3)}%`,
                }}
              />
            ))}
          </div>
        </Band>

        {/* Improvements. Brand orange in both themes, so its type stays black. */}
        <Band
          band="bg-btc text-black"
          className="flex flex-col gap-14 py-[76px]"
        >
          <H2 className="max-w-[15em]">
            Three ways transcripts got easier to use
          </H2>
          <Points items={IMPROVEMENTS} copyClass="text-black" />
        </Band>

        <Closing title="Even the best developers need help learning bitcoin">
          <Copy>
            Building this product with the Bitcoin Dev Project team at Chaincode
            Labs was really a test of critical thinking, considering the fact
            that I was building for developers.
          </Copy>
          <Copy>
            Getting to understand that even the best developers and techies still
            need a product that can help them learn and understand how bitcoin
            works humbles me in a way.
          </Copy>
        </Closing>
      </CaseStudy>

      <CaseStudyNav
        previousHref="/work/cardplug"
        nextHref="/work/zeus"
        projectHref="https://btctranscripts.com/"
      />
    </>
  );
}
