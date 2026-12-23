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
  PhoneTile,
  SplitBand,
  Stat,
  TileRow,
} from "@/app/components/case-study/sections";

export const metadata: Metadata = {
  title: "CardPlug Mobile App Redesign — Afolabi Oluwatobiloba",
  description:
    "Cardplug is a fintech mobile application designed to simplify the exchange of gift cards. A case study on the end-to-end redesign.",
};

const NOTES = [
  {
    title: "My role",
    copy: "Redesigning the product end to end and improving the general experience",
  },
  {
    title: "The business goal",
    copy: "Finding a way for users to stay engaged and complete transactions, which ends up making more money",
  },
  {
    title: "What I worked on",
    copy: "Splash screens, onboarding, the home screen, Cardplug Rewards and the design system",
  },
];

const SPLASHES = [
  "Splash iteration 1: the gift icon becomes the Cardplug wordmark, then a fan of gift cards sweeps across",
  "Splash iteration 2: brand icons for gift cards fall and stack at the bottom of the screen, then the Cardplug logo appears",
];

const ONBOARDING = [
  "Onboarding iteration 1: a photo collage above the words Best Rates, Instant Cash",
  "Onboarding iteration 2: a blue screen with a progress bar and an empty picture area",
  "Onboarding iteration 3: an illustration of a hand holding a magnifying glass over a chart",
  "Onboarding iteration 4: a stack of blue cards with an illustration of hands exchanging a card for cash",
];

const HOMES = [
  "Home iteration 1: three shortcuts, including Complete Verification, above a banner",
  "Home iteration 2: a verification prompt above the balance and three shortcuts",
  "Home iteration 3: a full-width rate calculator and a Start Trading banner",
  "Home iteration 4: illustrated Rate Calculator and Sell Gift Card shortcuts, with recent activity",
];

const REWARDS = [
  {
    title: "Rewards",
    before: "Old rewards screen with solid blue cards",
    after: "New rewards screen with illustrated cards",
  },
  {
    title: "Ambassador rewards",
    before: "Old ambassador rewards screen with three coloured shortcuts",
    after: "New ambassador rewards screen with illustrated shortcuts",
  },
  {
    title: "Leaderboard",
    before: "Old leaderboard with trophies on a light blue background",
    after: "New leaderboard with ranked avatars on a dark blue background",
  },
];

const IN_BAND = "bg-cs-bg text-cs-body";

/** A phone cut out of the original artboards, bezel included. */
function Phone({ name, alt }: { name: string; alt: string }) {
  return (
    <Image
      src={`/assets/cardplug/${name}.webp`}
      alt={alt}
      width={637}
      height={1306}
      sizes="240px"
      className="h-auto w-full"
    />
  );
}

/**
 * A phone (8px bezel on a 322 x 697 frame, radii kept as ratios) whose screen
 * is an animation. Reduced motion gets the first frame instead.
 */
function AnimatedPhone({ name, still, alt }: { name: string; still: string; alt: string }) {
  return (
    <div className="device-shot aspect-[322/697] w-full rounded-[8.7%/4.02%] bg-black p-[2.48%]">
      <div className="relative size-full overflow-hidden rounded-[6.54%/2.94%] bg-[#f9f9f9]">
        <picture>
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet={`/assets/cardplug/${still}.webp`}
          />
          <img
            src={`/assets/cardplug/${name}.webp`}
            alt={alt}
            width={612}
            height={1324}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </picture>
      </div>
    </div>
  );
}

/** Four iterations: two by two on phones, one row on desktop. */
function Iterations({
  name,
  alts,
  surface,
}: {
  name: string;
  alts: string[];
  surface?: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {alts.map((alt, i) => (
        <PhoneTile key={alt} caption={`Iteration ${i + 1}`} surface={surface}>
          <Phone name={`${name}-${i + 1}`} alt={alt} />
        </PhoneTile>
      ))}
    </div>
  );
}

export default function CardplugCaseStudy() {
  return (
    <>
      <CaseStudy>
        <Intro
          eyebrow="Cardplug mobile app redesign"
          title="Turning unused gift cards into instant cash"
          media={
            <div className="relative aspect-[646/598] w-full max-w-[610px] justify-self-center overflow-hidden rounded-[28px] bg-[#e0c2f7]">
              <Image
                src="/assets/work-cardplug.png"
                alt="Cardplug leaderboard screen shown on a phone against a lilac gradient"
                fill
                priority
                sizes="(max-width: 658px) 190vw, 1100px"
                className="object-cover"
              />
            </div>
          }
        >
          Cardplug is a fintech mobile application designed to simplify the
          exchange of gift cards. It’s a secure digital marketplace where users
          instantly convert unused gift cards into cash, purchase airtime and
          settle utility bills, in one unified, fast and secure financial
          ecosystem.
        </Intro>

        <Facts notes={NOTES} />

        {/* Art direction */}
        <Band className="flex flex-col gap-16 py-[76px]">
          <HeadingRow title="One illustration pack set the art direction">
            <Copy large>
              We introduced the use of the ilcons illustration pack into
              Cardplug to fit the art direction we had envisioned.
            </Copy>
          </HeadingRow>
          {/* White in both themes: the drawings are black line on white. */}
          <div className="rounded-[28px] border border-cs-line bg-white px-6 py-10 md:px-16 md:py-14">
            <Image
              src="/assets/cardplug/icon-grid.webp"
              alt="The ilcons illustration pack: rows of blue and black spot illustrations"
              width={1550}
              height={330}
              sizes="(max-width: 1280px) calc(100vw - 6rem), 1070px"
              className="h-auto w-full"
            />
          </div>
        </Band>

        {/* Splash screens */}
        <SplitBand band="bg-cs-band">
          <TileRow>
            {SPLASHES.map((alt, i) => (
              <PhoneTile key={alt} caption={`Iteration ${i + 1}`} surface={IN_BAND}>
                <AnimatedPhone
                  name={`splash-${i + 1}`}
                  still={`splash-${i + 1}-still`}
                  alt={alt}
                />
              </PhoneTile>
            ))}
          </TileRow>
          <div className="flex flex-col gap-6">
            <H2>Two splash screens, settled by an A/B test</H2>
            <Copy large>
              We came up with two splash screen prototypes that excited a few
              test users, and we got positive feedback from them which indicated
              we were off to a great start.
            </Copy>
            <Copy large>
              After conducting an A/B test, the result tilted towards Iteration
              1.
            </Copy>
          </div>
        </SplitBand>

        {/* Onboarding */}
        <Band className="flex flex-col gap-16 pt-[76px]">
          <HeadingRow title="Onboarding that tells the story better">
            <Copy large>
              We worked on a few iterations on how users get onboarded on
              Cardplug.
            </Copy>
          </HeadingRow>
          <Iterations name="onboarding" alts={ONBOARDING} />
        </Band>
        <SplitBand>
          <div className="flex flex-col gap-6">
            <H3>We chose the 4th iteration</H3>
            <Copy large>
              The prototype was engaging, and it leaned closer towards the art
              direction that was chosen. Another reason was it told the story
              better.
            </Copy>
          </div>
          <div className="w-full max-w-[330px] justify-self-center">
            <PhoneTile caption="Final decision">
              <AnimatedPhone
                name="final-decision-anim"
                still="final-decision-still"
                alt="The chosen onboarding: cards cycle through Best Rates, Instant Cash; No middleman, No delay; and Trade More, Unlock Rewards"
              />
            </PhoneTile>
          </div>
        </SplitBand>

        {/* Home screen */}
        <Band band="bg-cs-band" className="flex flex-col gap-16 py-[76px]">
          <HeadingRow title="A home screen with more room to grow">
            <div className="flex flex-col gap-5">
              <Copy large>
                Working on the home screen was very interesting because we had to
                add new features like the rate calculator and banners while
                creating an interface that’s pleasing to use.
              </Copy>
              <Copy large>
                We created 4 iterations, each with a different thought process.
              </Copy>
            </div>
          </HeadingRow>
          <Iterations name="home-iteration" alts={HOMES} surface={IN_BAND} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-16">
            <TileRow>
              <PhoneTile caption="Before" surface={IN_BAND}>
                <Phone name="home-old-phone" alt="The original Cardplug home screen" />
              </PhoneTile>
              <PhoneTile caption="After" surface={IN_BAND}>
                <Phone name="home-iteration-4" alt="The chosen home screen, iteration 4" />
              </PhoneTile>
            </TileRow>
            <div className="flex flex-col gap-6">
              <H3>We moved with the 4th iteration</H3>
              <Copy large>
                It gave us more room for scalability, and it was visually an
                upgrade to what previously existed.
              </Copy>
            </div>
          </div>
        </Band>

        {/* Rewards: the text takes the first cell of a two-by-two grid, so each
            comparison gets half the page. */}
        <Band className="grid gap-x-8 gap-y-16 py-[76px] lg:grid-cols-2">
          {/* The 2px lift lines the tops of the capitals up with the smaller
              heading beside it. */}
          <div className="flex flex-col gap-6 lg:-mt-0.5">
            <H2>Rewards already worked, so we changed only the interface</H2>
            <Copy large>
              Cardplug Rewards was focused on gamifying the user’s experience.
              It was created to expand user growth by letting users refer their
              friends and earn a reward. We redesigned only the interface
              because the experience was already working for Cardplug.
            </Copy>
            <Copy large>
              Because we had improved our design system and added illustrations,
              improving the UI was easy to implement.
            </Copy>
          </div>
          {REWARDS.map(({ title, before, after }, i) => (
            <article key={title} className="flex flex-col gap-7">
              <H3>{title}</H3>
              <div className="grid gap-4 sm:grid-cols-2">
                <PhoneTile caption="Before">
                  <Phone name={`rewards-old-${i + 1}`} alt={before} />
                </PhoneTile>
                <PhoneTile caption="After">
                  <Phone name={`rewards-new-${i + 1}`} alt={after} />
                </PhoneTile>
              </div>
            </article>
          ))}
        </Band>

        {/* Metrics, on Cardplug's blue */}
        <Band band="bg-sky text-ink" className="py-[76px]">
          <HeadingRow title="What my work on the project led to">
            <div className="flex flex-col gap-11">
              <Stat
                value="100%"
                label="Increase in productivity for the design team, from improving the design system"
                labelClass="text-deep"
              />
              <Stat
                value="100%"
                label="Test users who achieved their goal on the product, in comparison to the old design"
                labelClass="text-deep"
              />
            </div>
          </HeadingRow>
        </Band>

        <Closing title="Balancing business goals and user needs came first">
          <Copy>
            Redesigning Cardplug was an interesting one because of the decisions
            that went into it. Balancing the new organisation goals and user
            needs had to be the priority.
          </Copy>
          <Copy>
            I had to rework the design system to fit the art direction we were
            going with. Keep an eye out for more features that will be rolling
            out in the coming months.
          </Copy>
        </Closing>
      </CaseStudy>

      <CaseStudyNav
        previousHref="/work/divest"
        nextHref="/work/viciad"
        projectHref="#"
      />
    </>
  );
}
