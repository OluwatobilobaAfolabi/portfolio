import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyNav from "@/app/components/case-study/CaseStudyNav";
import {
  Band,
  CaseStudy,
  Closing,
  Copy,
  Facts,
  H2,
  H3,
  HeadingRow,
  Intro,
  Shot,
  SplitBand,
} from "@/app/components/case-study/sections";

export const metadata: Metadata = {
  title: "Zeus Wallet — Bitcoin Designathon ’25 — Afolabi Oluwatobiloba",
  description:
    "Redesigning onboarding for Zeus, a self-custodial Bitcoin and Lightning wallet, at the Bitcoin Design Community designathon.",
};

const NOTES = [
  {
    title: "The team",
    copy: "My teammate Timi and I worked on this project together.",
  },
  {
    title: "Our guides",
    copy: "Designers we look up to in the Bitcoin Design Community: Mo, Christoph, Erik and Design_r",
  },
  {
    title: "What we focused on",
    copy: "An interesting onboarding flow that educates users, and a loading screen that keeps them engaged",
  },
];

/* The hi-fi frames. The last three draw their bezel as an outside stroke, so
   their exports are a little larger, with a tighter corner. */
const PHONES: { alt: string; outset?: boolean }[] = [
  { alt: "Splash screen with the Zeus wordmark and three entry options" },
  { alt: "Onboarding: Payments you can trust" },
  { alt: "Onboarding: On-chain transfers" },
  { alt: "Onboarding: Lightning payments" },
  { alt: "Onboarding: Control the lightning" },
  { alt: "Loading screen: Zeus is starting your node, with an explainer" },
  { alt: "Homepage: an empty wallet with no recent transactions", outset: true },
  { alt: "Homepage: wallet balance with recent transactions", outset: true },
  { alt: "Homepage: the Receive BTC sheet", outset: true },
];

const CURRENT_APP = 6;

export default function ZeusCaseStudy() {
  return (
    <>
      <CaseStudy>
        <Intro
          eyebrow="Zeus Wallet, Bitcoin Designathon ’25"
          title="Onboarding that teaches people how Zeus works"
          media={
            <div className="@container relative aspect-[646/598] w-full max-w-[610px] justify-self-center overflow-hidden rounded-[28px] bg-zeus">
              <Image
                src="/assets/work-zeus-bg.png"
                alt=""
                aria-hidden
                width={1000}
                height={1131}
                priority
                sizes="(max-width: 658px) 109vw, 662px"
                className="pointer-events-none absolute top-0 left-[-4.23%] h-[111.92%] w-[108.46%] max-w-none object-cover"
              />
              <div className="absolute top-1/2 left-1/2 flex w-[50.619cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[2.477cqw]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/zeus-logo.svg"
                  alt="Zeus"
                  width={327}
                  height={126}
                  className="block h-[19.507cqw] w-full"
                />
                <span className="w-full text-center font-grotesk text-[2.786cqw] leading-[1.222] font-semibold text-white">
                  Zeus Wallet
                </span>
              </div>
            </div>
          }
        >
          Zeus Wallet is a self-custodial mobile Bitcoin and Lightning Network
          wallet for both Android and iOS that lets you remotely manage your own
          Lightning node, or even run one directly on your phone. It offers
          complete control over your funds, with no KYC requirements, no
          processing fees, and a fully open-source codebase under AGPLv3.
        </Intro>

        <Facts notes={NOTES} />

        {/* The designathon */}
        <SplitBand>
          <Shot
            src="/assets/zeus/designathon.webp"
            alt="The Bitcoin Design Community designathon site, open on the Zeus Redesign project"
            width={2624}
            height={1539}
          />
          <div className="flex flex-col gap-6">
            <H2>A designathon project to redesign Zeus</H2>
            <Copy large>
              The Bitcoin Design Community organized a designathon, and the Zeus
              redesign was one of the projects for designers to work on.
            </Copy>
          </div>
        </SplitBand>

        {/* The app before */}
        <Band band="bg-cs-band" className="flex flex-col gap-12 py-[76px]">
          <H2 className="max-w-[15em]">The app we set out to redesign</H2>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: CURRENT_APP }, (_, i) => (
              <Image
                key={i}
                src={`/assets/zeus/current-${i + 1}.webp`}
                alt={`The Zeus app before the redesign, screen ${i + 1} of ${CURRENT_APP}`}
                width={544}
                height={1177}
                sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 184px"
                className="h-auto w-full rounded-[20px] shadow-[0_0_0_1px_var(--color-cs-line)]"
              />
            ))}
          </div>
        </Band>

        {/* Process */}
        <SplitBand>
          <div className="flex flex-col gap-6">
            <H2>We agreed a process before designing anything</H2>
            <Copy large>
              With the guidance of designers we look up to in the Bitcoin Design
              Community, we had to define our design process to guide us towards
              coming up with an amazing solution.
            </Copy>
          </div>
          <Shot
            src="/assets/zeus/process.webp"
            alt="Our process: speak to the developer, see what users are saying online on Telegram and GitHub issues, and use the Bitcoin Design Guide with AI, to find which screens would have the highest impact if redesigned"
            width={1292}
            height={1082}
          />
        </SplitBand>

        {/* Research */}
        <Band band="bg-cs-band" className="flex flex-col gap-16 py-[76px]">
          <HeadingRow title="We asked users, and they didn’t disappoint">
            <div className="flex flex-col gap-5">
              <Copy large>
                Because we wanted to come up with a great design for the Zeus
                redesign, we decided to hear what users had to say, their
                frustrations and the things they love about the product.
              </Copy>
              <Copy large>
                We posted on Stacker News, and also got in the Telegram channel
                to engage users.
              </Copy>
            </div>
          </HeadingRow>
          <div className="flex flex-col gap-6">
            <H3>Telegram</H3>
            <div className="grid items-start gap-6 lg:grid-cols-2">
              <Shot
                src="/assets/zeus/telegram-1.webp"
                alt="Telegram feedback from Zeus users"
                width={1448}
                height={636}
              />
              <Shot
                src="/assets/zeus/telegram-2.webp"
                alt="More Telegram feedback from Zeus users"
                width={1448}
                height={390}
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-baseline justify-between gap-4">
              <H3>Stacker News</H3>
              <a
                href="https://stacker.news/items/978900"
                className="shrink-0 underline decoration-1 underline-offset-4 hover:text-cs-body"
              >
                Read the thread
              </a>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {/* The captures are wide with empty margins; the crop keeps the
                  thread's own column. */}
              {[1, 2, 3].map((n) => (
                <Shot
                  key={n}
                  src={`/assets/zeus/stacker-${n}.webp`}
                  alt={`Stacker News thread with user feedback, part ${n}`}
                  width={1514}
                  height={802}
                  sizes="(max-width: 1023px) 150vw, 600px"
                  className="aspect-[980/802] object-cover"
                />
              ))}
            </div>
          </div>
        </Band>

        {/* Friction points and ideas. Brand orange, so its type stays black. */}
        <Band
          band="bg-zeus text-black"
          className="flex flex-col gap-14 py-[76px]"
        >
          <H2 className="max-w-[15em]">
            Slow loading and confusing onboarding were the common complaints
          </H2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-x-16 gap-y-10">
            <div className="flex flex-col gap-3">
              <H3>Friction points</H3>
              <Copy className="">
                We went through what users had to say, and the common thing we
                noticed users complained about was the loading time it took to
                open. Another thing users complained about was the confusion when
                they began onboarding.
              </Copy>
            </div>
            <div className="flex flex-col gap-3">
              <H3>Ideas</H3>
              <Copy className="">
                Timi and I decided to focus on creating an interesting
                onboarding flow that educates users, and also to design an
                engaging loading screen that keeps users engaged.
              </Copy>
            </div>
          </div>
        </Band>

        {/* Iterations */}
        <Band className="flex flex-col gap-16 py-[76px]">
          <HeadingRow title="Two iterations, decided by a community poll">
            <div className="flex flex-col gap-5">
              <Copy large>
                My teammate and I went ahead to brainstorm, and we came up with
                two iterations to onboard users.
              </Copy>
              <Copy large>
                We put up these two iterations on the Bitcoin Design Community
                Discord so we could conduct an A/B test to see what works better
                for users. We set up a poll, and our final decision on what
                works better was made.
              </Copy>
            </div>
          </HeadingRow>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Shot
              src="/assets/zeus/iteration-1.webp"
              alt="Our Discord post sharing the two onboarding prototypes with the community"
              width={1132}
              height={959}
            />
            <Shot
              src="/assets/zeus/iteration-2.webp"
              alt="The Discord poll asking which prototype works better, with option A chosen"
              width={1062}
              height={960}
            />
          </div>
        </Band>

        {/* Final designs */}
        <Band band="bg-cs-band" className="flex flex-col gap-12 py-[76px]">
          <H2 className="max-w-[15em]">
            The final designs explain Zeus from the first screen
          </H2>
          <div className="mx-auto grid w-full max-w-[864px] grid-cols-2 gap-6 md:grid-cols-3">
            {PHONES.map(({ alt, outset }, i) => (
              <Image
                key={alt}
                src={`/assets/zeus/phone-${i + 1}.webp`}
                alt={alt}
                width={outset ? 568 : 544}
                height={outset ? 1202 : 1177}
                sizes="(max-width: 767px) 45vw, 272px"
                className={`phone-shot h-auto w-full ${
                  outset ? "phone-shot--outset" : ""
                }`}
              />
            ))}
          </div>
        </Band>

        <Closing title="Even technical people need a product to explain itself">
          <Copy>
            I loved this project because I got to really understand the
            importance of in-app education in a product. Even the most technical
            people still need to understand what a few things in a product do.
          </Copy>
          <Copy>
            Another takeaway for me was I got to experience working on an open
            source project and building with transparency.
          </Copy>
        </Closing>
      </CaseStudy>

      <CaseStudyNav
        previousHref="/work/transcripts"
        projectHref="https://zeusln.com/"
      />
    </>
  );
}
