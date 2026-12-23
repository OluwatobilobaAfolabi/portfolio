import type { Metadata } from "next";
import Image from "next/image";
import CaseStudyNav from "@/app/components/case-study/CaseStudyNav";
import {
  Band,
  CaseStudy,
  Copy,
  Facts,
  H1,
  H2,
  H3,
  HeadingRow,
  Points,
  RuledList,
  SplitBand,
} from "@/app/components/case-study/sections";
import ViciadMotion from "@/app/components/viciad/ViciadMotion";
import { WORDMARK } from "@/app/components/viciad/wordmark";

export const metadata: Metadata = {
  title: "VICIAD Website Redesign — Afolabi Oluwatobiloba",
  description:
    "How I redesigned and built the website of VICIAD, a Nigerian engineering and construction company, and made the case for its logo.",
};

/* VICIAD's own light surface, used for everything about the old site. */
const STONE = "bg-[#F4F5F0] text-[#0A0A0A]";

const ROLE = [
  {
    title: "My role",
    copy: "Sole designer and developer, designing and building with Claude",
  },
  {
    title: "What I led",
    copy: "The brand direction, including the decision to keep the logo I had revised",
  },
  {
    title: "What I worked on",
    copy: "Logo revision, copy, motion and six pages: home, company, HSSE policy, gallery, services and contact",
  },
];

const OLD_PROBLEMS = [
  "“Expirience” and “agrrements” were misspelled on the homepage.",
  "The contact icons were mixed up: a map pin for email, a phone for the address and an envelope for the phone numbers.",
  "A purple tint covered the main photograph, hiding the construction it was there to show.",
  "Text, buttons and figures were packed together, so nothing stood out as the next step.",
];

const PALETTE = [
  {
    name: "Purple",
    use: "#6D2C94, only for the logo, current page and main button",
    tile: "bg-[#6D2C94]",
  },
  {
    name: "Ink",
    use: "#0A0A0A, headings and dark sections",
    tile: "bg-[#0A0A0A]",
  },
  { name: "Concrete", use: "#6F6F68, body text", tile: "bg-[#6F6F68]" },
  { name: "Stone", use: "#F4F5F0, quiet sections", tile: STONE },
  {
    name: "White",
    use: "#FFFFFF, pages and cards",
    tile: "bg-white text-[#0A0A0A]",
  },
];

const SCROLL = [
  {
    alt: "The first floors of a building drawn as white lines on black",
    caption: "It starts with the ground floor, drawn in line",
  },
  {
    alt: "The wireframe tower rising beside the words From feasibility to final commissioning",
    caption: "Floors go up as the first promise appears",
  },
  {
    alt: "The complete wireframe tower beside the words Independent advice. Quality-assured delivery.",
    caption: "The full tower stands, then turns real",
  },
];

const COMPARISONS = [
  {
    title: "First view",
    slug: "hero",
    ratio: "aspect-[1374/717]",
    copy: "“Provision Of Quality Engineering And Construction Services” became “Engineering That Holds. Construction That Lasts.” One clear photograph replaced three competing ones, and the company figures moved down to a section of their own.",
    before: "Old homepage hero with a purple tint and two overlapping photographs",
    after: "New homepage hero with one photograph and a two-line headline",
  },
  {
    title: "Services",
    slug: "services",
    ratio: "aspect-[1374/722]",
    copy: "The heading now answers a client’s first question: can I hire you for one part of a project? The six services got the full width of the page, and the longest descriptions were trimmed.",
    before: "Old services section with six narrow cards squeezed into half the page",
    after: "New services section headed The whole project cycle, or any single stage of it",
  },
  {
    title: "Getting in touch",
    slug: "contact",
    ratio: "aspect-[1374/636]",
    copy: "The homepage footer used to ask for an email address and nothing else. “Get in Touch” now stays in the menu on every page and leads to a form that asks what you’re building. Optional fields say so, and each contact detail has the right icon.",
    before: "Old footer with a single email field and mismatched contact icons",
    after: "New contact form beside cards for email and address",
  },
];

const GALLERY = [
  {
    title: "One project, in depth",
    copy: "The gallery follows a single job, a road to an offshore loading jetty, through 16 photographs.",
  },
  {
    title: "Captions an engineer would use",
    copy: "“Pile cap reinforcement over the river” tells a technical buyer exactly what they’re looking at.",
  },
  {
    title: "Two ways to look",
    copy: "The slideshow is for taking each photograph in. The grid is for finding one quickly.",
  },
];

const PHONES = [
  "Wireframe tower on a phone",
  "The photographed tower on a phone",
  "The homepage introduction on a phone",
];

const RESULTS = [
  {
    title: "How I read the results",
    copy: "The site has just launched and the client’s feedback has been positive. That tells me the direction is right for them. It doesn’t yet tell me the site wins work, so I’m not claiming it does.",
  },
  {
    title: "What I’d measure next",
    copy: "How many visitors send an enquiry, how many reach the gallery first, and whether people on slower mobile connections wait for the opening or leave.",
  },
  {
    title: "What I’d improve next",
    copy: "The contact form opens the visitor’s email app, which adds a step at the worst moment. I’d send it directly from the page. I’d also add more projects to the gallery, each told as fully as the jetty.",
  },
];

const PAIR =
  "grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-4";

/** One side of a before/after pair of page captures. */
function PageShot({
  src,
  alt,
  era,
  ratio,
}: {
  src: string;
  alt: string;
  era: "before" | "after";
  ratio: string;
}) {
  const before = era === "before";
  return (
    <figure
      className={`flex flex-col gap-3.5 rounded-[20px] px-4 pt-4 pb-3.5 ${
        before ? STONE : "bg-cs-band text-cs-body"
      }`}
    >
      <div className={`relative overflow-hidden rounded-[10px] ${ratio}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 976px) calc(100vw - 5rem), 560px"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="text-[16px] font-medium">
        {before ? "Before" : "After"}
      </figcaption>
    </figure>
  );
}

/* Dark in both themes, as it was designed: the new VICIAD opens on black. */
export default function ViciadCaseStudy() {
  return (
    <>
      <CaseStudy dark>
        <Band className="flex flex-col gap-12 pt-[54px] pb-14">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-end gap-x-16 gap-y-7">
            <div className="flex flex-col gap-7">
              <p className="font-medium text-cs-body">
                VICIAD website redesign, 2026
              </p>
              <H1>Making VICIAD look as solid as its work</H1>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-[21px] leading-[1.5] text-pretty text-cs-body">
                VICIAD is a Nigerian engineering and construction company
                working on roads, foundations and marine jetties. Its website
                undersold it. I designed and built the new one with Claude, and
                made the case for the logo it carries.
              </p>
              <p>
                <a
                  href="https://www.viciad.org/"
                  className="font-semibold underline underline-offset-[5px] hover:text-cs-body"
                >
                  Visit viciad.org
                </a>
              </p>
            </div>
          </div>
          <div className="relative">
            <ViciadMotion
              priority
              sizes="(max-width: 1280px) calc(100vw - 3rem), 1200px"
              className="aspect-[1374/760] rounded-[20px] shadow-[0_0_0_1px_#2E2E2E]"
              buttonClassName="right-[clamp(8px,1.2vw,16px)] bottom-[clamp(6px,1.2vw,16px)] bg-white text-[#0A0A0A] hover:bg-[#E3E3DF] focus-visible:outline-white"
            />
          </div>
        </Band>

        <Facts notes={ROLE} />

        {/* The old site */}
        <SplitBand band={STONE} padding="py-[54px]">
          <Image
            src="/assets/viciad/old-home.webp"
            alt="The full old VICIAD homepage, with a purple hero, a services grid, client logos and a footer"
            width={1100}
            height={1941}
            sizes="(max-width: 393px) calc(100vw - 3rem), 345px"
            className="h-auto w-full max-w-[345px] justify-self-center rounded-[14px] shadow-[0_0_0_1px_#D5D6CF]"
          />
          <div className="flex flex-col gap-7">
            <H2>The old site promised quality and didn’t show it</H2>
            <Copy large className="">
              VICIAD’s client list includes state governments and oil and gas
              companies. For a firm that sells precision, every careless detail
              on its own website argues against it.
            </Copy>
            <RuledList items={OLD_PROBLEMS} line="border-[#CDCEC6]" />
          </div>
        </SplitBand>

        {/* The logo */}
        <Band className="flex flex-col gap-12 py-[54px]">
          <HeadingRow title="The biggest call: holding on to the right logo">
            <div className="flex flex-col gap-5">
              <Copy>
                I had already revised the logo, and we had moved ahead with the
                new brand language. Then the client hired someone else to redo
                it, and the result didn’t fit the direction we had agreed.
              </Copy>
              <Copy>
                I made the case for keeping my version. It carries the
                seriousness and luxury the brand was aiming for, and it belongs
                with everything else on the site. The client agreed.
              </Copy>
              <Copy>
                The revision removes rather than adds. The separate V symbol and
                the squeezed descriptor are gone, and the name stands alone.
              </Copy>
            </div>
          </HeadingRow>
          <div className={PAIR}>
            <figure className="flex flex-col gap-6 rounded-[20px] bg-white p-8 text-[#0A0A0A]">
              <div className="flex min-h-[220px] flex-1 items-center justify-center">
                <Image
                  src="/assets/viciad/old-logo.webp"
                  alt="Old VICIAD logo: a V symbol, the name, and Engineering and Construction in condensed type"
                  width={900}
                  height={266}
                  sizes="420px"
                  className="h-auto w-full max-w-[420px]"
                />
              </div>
              <figcaption className="text-[16px] font-medium">Before</figcaption>
            </figure>
            <figure className={`flex flex-col gap-6 rounded-[20px] p-8 ${STONE}`}>
              <div className="flex min-h-[220px] flex-1 items-center justify-center">
                <svg
                  viewBox="0 0 144.285 32"
                  role="img"
                  aria-label="Revised VICIAD logo: the name alone, drawn in double lines"
                  className="block h-auto w-full max-w-[440px]"
                >
                  <path fill="#6D2C94" d={WORDMARK} />
                </svg>
              </div>
              <figcaption className="text-[16px] font-medium">After</figcaption>
            </figure>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] overflow-hidden rounded-[20px] border border-cs-line">
            {PALETTE.map(({ name, use, tile }) => (
              <div key={name} className={`min-h-32 p-6 ${tile}`}>
                <p className="font-semibold">{name}</p>
                <p className="text-[16px]">{use}</p>
              </div>
            ))}
          </div>
        </Band>

        {/* The opening */}
        <Band band="bg-cs-band" className="flex flex-col gap-12 py-[54px]">
          <HeadingRow title="The homepage builds a tower as you scroll">
            <Copy large>
              VICIAD takes projects from feasibility study to final
              commissioning. The opening shows that instead of explaining it.
              Lines on a black page rise into a full structure, then become the
              real building.
            </Copy>
          </HeadingRow>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-x-4 gap-y-8">
            {SCROLL.map(({ alt, caption }, i) => (
              <figure key={caption} className="flex flex-col gap-3.5">
                <Image
                  src={`/assets/viciad/scroll-${i + 1}.webp`}
                  alt={alt}
                  width={1280}
                  height={800}
                  sizes="(max-width: 776px) calc(100vw - 3rem), 400px"
                  className="h-auto w-full rounded-[14px]"
                />
                <figcaption className="text-[16px] text-cs-body">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Band>

        {/* Before and after */}
        <Band className="flex flex-col gap-[52px] pt-[54px] pb-[60px]">
          <H2 className="max-w-[15em]">
            Same company, said with more confidence
          </H2>
          {COMPARISONS.map(({ title, slug, ratio, copy, before, after }) => (
            <article key={slug} className="flex flex-col gap-7">
              <div className={PAIR}>
                <H3>{title}</H3>
                <Copy>{copy}</Copy>
              </div>
              <div className={PAIR}>
                <PageShot
                  src={`/assets/viciad/${slug}-before.webp`}
                  alt={before}
                  era="before"
                  ratio={ratio}
                />
                <PageShot
                  src={`/assets/viciad/${slug}-after.webp`}
                  alt={after}
                  era="after"
                  ratio={ratio}
                />
              </div>
            </article>
          ))}
        </Band>

        {/* The gallery */}
        <Band band={STONE} className="flex flex-col gap-12 py-[54px]">
          <HeadingRow title="The strongest proof was already on site">
            <Copy large className="">
              Anyone can claim quality. VICIAD has photographs of its crews
              building a jetty in a river, so those now carry the argument.
            </Copy>
          </HeadingRow>
          <div className="relative aspect-[1374/740] overflow-hidden rounded-[20px] shadow-[0_0_0_1px_#D5D6CF]">
            <Image
              src="/assets/viciad/gallery.webp"
              alt="Gallery grid of numbered, captioned site photographs from the jetty project"
              fill
              sizes="(max-width: 1280px) calc(100vw - 3rem), 1200px"
              className="object-cover object-bottom"
            />
          </div>
          <Points items={GALLERY} copyClass="" />
        </Band>

        {/* On a phone */}
        <SplitBand padding="py-[54px]">
          <div className="flex flex-col gap-6">
            <H2>The tower still goes up on a phone</H2>
            <Copy large>
              The opening wasn’t cut for small screens. The tower is framed for
              a tall view, and its captions move from the sides to the lower
              edge.
            </Copy>
            <Copy large>
              Below it, columns stack, headings keep their two tones and the
              menu folds behind one button.
            </Copy>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
            {PHONES.map((alt, i) => (
              <div
                key={alt}
                className="rounded-[18px] bg-black p-1 shadow-[0_0_0_1px_#545454] sm:rounded-[28px] sm:p-1.5"
              >
                <Image
                  src={`/assets/viciad/phone-${i + 1}.webp`}
                  alt={alt}
                  width={693}
                  height={1499}
                  sizes="(max-width: 1024px) 33vw, 180px"
                  className="h-auto w-full rounded-[14px] sm:rounded-[22px]"
                />
              </div>
            ))}
          </div>
        </SplitBand>

        {/* Built with Claude */}
        <Band band={STONE} className="py-[54px]">
          <HeadingRow title="Designed and built with Claude">
            <div className="flex flex-col gap-5">
              <Copy large className="">
                I used Claude from design through to the finished site. The
                tower at the top of this page isn’t a video. It’s drawn live in
                code, the way it runs on the homepage.
              </Copy>
              <Copy large className="">
                Claude helped me design and build. The direction, and the call
                to hold on to the logo, were mine.
              </Copy>
            </div>
          </HeadingRow>
        </Band>

        {/* The bottom padding clears the fixed dock. */}
        <Band
          band="bg-cs-band"
          className="flex flex-col gap-12 pt-[54px] pb-[136px]"
        >
          <H2 className="max-w-[16em]">
            The client is happy. The numbers come next.
          </H2>
          <Points items={RESULTS} />
        </Band>
      </CaseStudy>

      <CaseStudyNav
        previousHref="/work/cardplug"
        nextHref="/work/transcripts"
        projectHref="https://www.viciad.org/"
      />
    </>
  );
}
