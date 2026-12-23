import Image from "next/image";
import ViciadMotion from "./viciad/ViciadMotion";
import WorkCard from "./WorkCard";

/* Artwork sizes are expressed in cqw against the 646px-wide media window of
   the artboard, so every composition keeps its designed proportions as the
   grid narrows. */

const CARD_SIZES = "(max-width: 767px) 100vw, 50vw";

function DivestMedia() {
  return (
    /* The case study's own canvas colour, dark in both themes like the app. */
    <div className="flex size-full items-center justify-center bg-[#0E0E0E]">
      <Image
        src="/assets/divest/rebrand-hero.webp"
        alt="Two phones showing the new dark Divest app: Private Banking and Crypto to Cash"
        width={1586}
        height={1643}
        sizes={CARD_SIZES}
        className="h-[88%] w-auto max-w-none"
      />
    </div>
  );
}

function CardplugMedia() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Image
        src="/assets/work-divest.png"
        alt=""
        fill
        sizes={CARD_SIZES}
        className="object-cover"
      />
      <Image
        src="/assets/work-cardplug.png"
        alt=""
        fill
        sizes={CARD_SIZES}
        className="object-cover"
      />
    </div>
  );
}

/** The live opening of the new homepage, running on a laptop. */
function ViciadMedia() {
  return (
    <div className="relative flex size-full flex-col items-center justify-center bg-black">
      {/* Lid: the bezel, a camera and a 16:10 screen */}
      <div className="w-[87%] rounded-t-[2.8cqw] bg-[#17181B] px-[1.5cqw] pb-[1.8cqw] shadow-[inset_0_0_0_1px_#55585F]">
        <span
          aria-hidden
          className="mx-auto my-[0.75cqw] block size-[0.7cqw] rounded-full bg-[#34363C]"
        />
        <ViciadMotion
          sizes="(max-width: 767px) 84vw, 42vw"
          className="aspect-[1374/859] rounded-[0.6cqw]"
          buttonClassName="right-1.5 bottom-1.5 sm:right-4 sm:bottom-4 bg-white text-[#0A0A0A] hover:bg-[#E3E3DF] focus-visible:outline-white"
        />
      </div>
      {/* Base, with the notch that opens it */}
      <div
        aria-hidden
        data-paint="#BEC0BC"
        className="flex h-[2.4cqw] w-[97%] justify-center rounded-t-[0.4cqw] rounded-b-[2.2cqw] bg-linear-to-b from-[#DCDDDA] to-[#9FA19D]"
      >
        <span className="block h-[0.95cqw] w-[15%] rounded-b-[0.9cqw] bg-[#8C8E8A]" />
      </div>
    </div>
  );
}

function TranscriptsMedia() {
  return (
    <div className="flex size-full items-center justify-center bg-cv-bg">
      <div className="flex items-center justify-center gap-[1.775cqw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/bitcoin-circle.svg"
          alt=""
          width={129}
          height={129}
          className="block size-[19.967cqw] shrink-0"
        />
        <span className="font-logo text-[14.199cqw] leading-[normal] font-bold italic whitespace-nowrap text-cv-ink">
          Transcripts
        </span>
      </div>
    </div>
  );
}

function BitsaccoMedia() {
  return (
    <div className="flex size-full items-center justify-center bg-night">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/bitsacco-logo.svg"
        alt="Bitsacco"
        width={547}
        height={547}
        className="block size-[84.675cqw]"
      />
    </div>
  );
}

function ZeusMedia() {
  return (
    <div className="relative size-full overflow-hidden bg-cv-bg">
      <Image
        src="/assets/work-zeus-bg.png"
        alt=""
        aria-hidden
        width={1000}
        height={1131}
        sizes="(max-width: 767px) 109vw, 55vw"
        className="pointer-events-none absolute top-0 left-[-4.23%] h-[111.92%] w-[108.46%] max-w-none object-cover"
      />
      <div className="absolute left-1/2 top-1/2 flex w-[50.619cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[2.477cqw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/zeus-logo.svg"
          alt="Zeus Wallet"
          width={327}
          height={126}
          className="block h-[19.507cqw] w-full"
        />
        <span className="font-grotesk w-full text-center text-[2.786cqw] leading-[1.222] font-semibold text-white">
          Zeus Wallet
        </span>
      </div>
    </div>
  );
}

type Project = {
  title: string;
  description: string;
  media: React.ReactNode;
  href?: string;
};

const PROJECTS: Project[] = [
  {
    title: "Divest",
    href: "/work/divest",
    description:
      "Rebranding Crypto to Cash and Private Banking to win high-net-worth clients, with a dark-mode-only app.",
    media: <DivestMedia />,
  },
  {
    title: "Cardplug Mobile App Redesign",
    href: "/work/cardplug",
    description:
      "A secure digital marketplace that enables users to instantly convert unused gift cards into cash.",
    media: <CardplugMedia />,
  },
  {
    title: "Viciad Website Redesign",
    href: "/work/viciad",
    description:
      "A new website and a revised logo that make a Nigerian engineering and construction company look as solid as its work.",
    media: <ViciadMedia />,
  },
  {
    href: "/work/transcripts",
    title: "Bitcoin Transcripts 2.0",
    description:
      "An organized, searchable FOSS archive of transcripts from bitcoin meetups, conferences, podcasts, and more.",
    media: <TranscriptsMedia />,
  },
  {
    title: "Bitsacco 2.0",
    description:
      "Bitsacco is a platform that aims to revolutionise personal and collective savings in Bitcoin.",
    media: <BitsaccoMedia />,
  },
  {
    href: "/work/zeus",
    title: "Zeus Wallet - Bitcoin Designathon ’25",
    description:
      "Zeus Wallet puts the Lightning Network in your pocket. Connect to your own Bitcoin node or run one right on your phone.",
    media: <ZeusMedia />,
  },
];

export default function SelectedWorks() {
  return (
    <section>
      <h1 className="font-display text-[clamp(3rem,11.5vw,15rem)] leading-[0.9] font-bold tracking-[-0.04em] text-cv-ink uppercase">
        Selected <span className="font-light text-cv-select">Works</span>
      </h1>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-16 md:auto-rows-fr md:grid-cols-2 lg:mt-14 lg:gap-y-24">
        {PROJECTS.map((project, i) => (
          <WorkCard key={project.title} number={i + 1} {...project} />
        ))}
      </div>
    </section>
  );
}
