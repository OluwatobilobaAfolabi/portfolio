import type { Metadata } from "next";
import Image from "next/image";
import { Bricolage_Grotesque, Work_Sans } from "next/font/google";
import CaseStudyNav from "@/app/components/case-study/CaseStudyNav";

export const metadata: Metadata = {
  title: "Divest Rebrand Case Study — Afolabi Oluwatobiloba",
  description:
    "How Divest rebranded Crypto to Cash and Private Banking to win high-net-worth clients, with a dark-mode-only app built with Claude.",
};

/* The rebrand's own faces, loaded for this page only. */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

/*
 * This page is dark in both themes, because the case study is about Divest
 * going dark mode only. Its colours are therefore literal values from the
 * design rather than the site's theme tokens.
 *
 * The heading utilities are marked important to beat the unlayered Audiowide
 * rule in globals.css.
 */
const DISPLAY =
  "font-[family-name:var(--font-bricolage)]! font-semibold! text-balance";
const H2 = `${DISPLAY} text-[clamp(34px,4vw,54px)] leading-[1.06] tracking-[-0.025em]!`;
const H3 = `${DISPLAY} text-[32px] leading-[1.15] tracking-[-0.015em]!`;
const LABEL =
  "font-[family-name:var(--font-work-sans)]! font-semibold! tracking-normal!";

const CONTAINER = "mx-auto w-full max-w-[1280px] px-6 md:px-10";
const TWO_UP =
  "grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))]";
const SOFT = "text-[#D0D0D0]";

const STATS = [
  { value: "300k+", label: "Users, kept through the rebrand" },
  { value: "$1M+", label: "Transaction volume, held since launch" },
  {
    value: "2x+",
    label: "Private Banking users in its second month, compared with its first",
  },
];

const ROLE = [
  {
    title: "My role",
    copy: "Design engineer, building with Claude. I worked closely with the CTO, two product managers and two other designers.",
  },
  {
    title: "What I led",
    copy: "The decision to make Divest a dark-mode-only app",
  },
  {
    title: "What I worked on",
    copy: "Home screens, crypto to cash conversion, Divest VIP, profile for both products, transaction details and email templates",
  },
];

const OLD_PROBLEMS = [
  "Purple, green and red all compete above the main button.",
  "Rate charts take more space than the account the money is paid into.",
  "Illustrated faces and a promo banner share the screen with someone’s money.",
];

const PALETTE = [
  { name: "Canvas", hex: "#0E0E0E", use: "every screen" },
  { name: "Card", hex: "#1B1B1B", use: "cards and sheets" },
  { name: "Raised", hex: "#222222", use: "inputs and rows in sheets" },
  { name: "Selected", hex: "#2E2E2E", use: "active tabs and icons" },
  { name: "Action", hex: "#FFFFFF", use: "one main button", light: true },
];

const COMPARISONS = [
  {
    title: "Home",
    slug: "home",
    copy: "A price and a percentage replaced the rate charts. The main button now sits inside the payout account it pays into. The promo banner is gone from the first view.",
    before: "Old Crypto to Cash home",
    after: "New Crypto to Cash home",
  },
  {
    title: "Profile",
    slug: "profile",
    copy: "The purple header is gone, and “Tier 3” became “Verified”, which needs no explaining. Both products now share one profile layout, so moving between them feels familiar.",
    before: "Old profile screen with a purple header",
    after: "New dark profile screen with grouped settings",
  },
  {
    title: "Wallet address",
    slug: "wallet",
    copy: "The title now says what to do. A four-line yellow warning became two short sentences. The QR code and the full address share one card, because people need them together.",
    before: "Old wallet address screen with a yellow warning block",
    after: "New screen titled Send USDT to this address",
  },
  {
    title: "Transaction details",
    slug: "transaction",
    copy: "The torn-paper receipt is gone, and the status badge no longer covers the label above the amount. The amount leads, and the details sit in two clear groups: the transaction, then what was sent.",
    before: "Old transaction details screen styled as a paper receipt",
    after: "New transaction details screen with grouped dark cards",
  },
];

const CONVERSION = [
  {
    title: "Ask a real question",
    copy: "“Select a payout method” became “Where should we send your NGN?” The app also says when it will remember a choice.",
  },
  {
    title: "Cut the lecture",
    copy: "The old sheet explained what a crypto network is. The new one shows the options, with real logos in place of generic icons.",
  },
  {
    title: "Warn at the right moment",
    copy: "The warning comes back just before money moves, naming the exact coin and network to use.",
  },
];

/** One side of a before/after pair: a phone on its era's background. */
function PhoneFigure({
  src,
  alt,
  era,
}: {
  src: string;
  alt: string;
  era: "before" | "after";
}) {
  const before = era === "before";
  return (
    <figure
      className={`flex flex-col items-center gap-4 rounded-[28px] px-5 pt-6 pb-[18px] ${
        before ? "bg-[#F4F3F8]" : "bg-[#1B1B1B]"
      }`}
    >
      <div
        className={`w-full max-w-[240px] rounded-[39px] p-2 ${
          before ? "bg-[#17131D]" : "bg-black shadow-[0_0_0_1px_#545454]"
        }`}
      >
        <Image
          src={src}
          alt={alt}
          width={840}
          height={1819}
          sizes="224px"
          className="h-auto w-full rounded-[31px]"
        />
      </div>
      <figcaption
        className={`text-[16px] font-medium ${
          before ? "text-[#2F1A4A]" : SOFT
        }`}
      >
        {before ? "Before" : "After"}
      </figcaption>
    </figure>
  );
}

export default function DivestCaseStudy() {
  return (
    <>
      <main
        id="top"
        className={`${bricolage.variable} ${workSans.variable} overflow-hidden bg-[#0E0E0E] font-[family-name:var(--font-work-sans)] text-[18px] leading-[1.6] text-white`}
      >
        {/* Intro */}
        <section
          className={`${CONTAINER} grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-12 pt-[72px] pb-[88px]`}
        >
          <div className="flex flex-col gap-7">
            <p className={`font-medium ${SOFT}`}>Divest rebrand, 2026</p>
            <h1
              className={`${DISPLAY} text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.03em]!`}
            >
              Making Divest feel like a private bank
            </h1>
            <p
              className={`max-w-[34em] text-[21px] leading-[1.5] text-pretty ${SOFT}`}
            >
              Divest rebranded both of its products, Crypto to Cash and Private
              Banking, to win high-net-worth clients. As a design engineer, I
              led the decision to go dark mode only and built my screens with
              Claude.
            </p>
          </div>
          <Image
            src="/assets/divest/rebrand-hero.webp"
            alt="Two phones showing the new Private Banking home with a total balance in dollars, and the new Crypto to Cash home"
            width={1586}
            height={1643}
            priority
            sizes="(max-width: 658px) calc(100vw - 3rem), 610px"
            className="h-auto w-full max-w-[610px] justify-self-center"
          />
        </section>

        {/* Results and role */}
        <section className="bg-[#1B1B1B]">
          <div
            className={`${CONTAINER} grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-x-14 gap-y-11 py-14`}
          >
            {STATS.map(({ value, label }) => (
              <div key={value} className="flex flex-col gap-2.5">
                <p
                  className={`${DISPLAY} text-[60px] leading-none tracking-[-0.03em]`}
                >
                  {value}
                </p>
                <p className={`text-pretty ${SOFT}`}>{label}</p>
              </div>
            ))}
            {ROLE.map(({ title, copy }) => (
              <div key={title} className="flex flex-col gap-2">
                <h2 className={`${LABEL} text-[18px]`}>{title}</h2>
                <p className={`text-pretty ${SOFT}`}>{copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The old app */}
        <section className="bg-[#F4F3F8] text-[#2F1A4A]">
          <div className={`${CONTAINER} ${TWO_UP} items-center gap-16 py-[76px]`}>
            <div className="w-full max-w-[330px] justify-self-center rounded-[58px] bg-[#17131D] p-[11px]">
              <Image
                src="/assets/divest/home-before.webp"
                alt="The old Crypto to Cash home, with a purple header, green tabs, rate charts and a green promo banner"
                width={840}
                height={1819}
                sizes="308px"
                className="h-auto w-full rounded-[47px]"
              />
            </div>
            <div className="flex flex-col gap-7">
              <h2 className={H2}>
                The old Divest was playful. The Business needed it to be
                serious.
              </h2>
              <p className="text-[20px] text-pretty">
                The rebrand was a business decision. Divest wanted
                high-net-worth individuals, and its app had been built on bright
                colour, illustration and cheerful promotion. Someone deciding
                where to keep serious money needed to see a more mature product.
              </p>
              <ul className="flex flex-col border-b border-[#CFC9DB]">
                {OLD_PROBLEMS.map((problem) => (
                  <li key={problem} className="border-t border-[#CFC9DB] py-[18px]">
                    {problem}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Dark mode only */}
        <section className={`${CONTAINER} flex flex-col gap-16 py-[76px]`}>
          <div className={`${TWO_UP} gap-x-16 gap-y-8`}>
            <h2 className={H2}>The biggest call: one theme, and it’s dark</h2>
            <div className={`flex flex-col gap-5 text-pretty ${SOFT}`}>
              <p>
                I led the decision to go dark mode only. Dark backgrounds
                naturally signal exclusivity, authority and focus, which is how
                Divest needed to feel to high-net-worth clients.
              </p>
              <p>
                Our CTO questioned dropping light mode. I made that case and he
                got on board, and conversations with a few users supported the
                decision.
              </p>
              <p>
                It has a cost: dark screens can be harder to read. So contrast
                became a rule. Nothing people must read goes below 14px, and
                placeholder text went from 3.7:1 to 5.9:1 against its field.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] overflow-hidden rounded-[20px] border border-[#2E2E2E]">
            {PALETTE.map(({ name, hex, use, light }) => (
              <div
                key={name}
                style={{ backgroundColor: hex }}
                className={`flex min-h-[120px] flex-col justify-end p-6 ${
                  light ? "text-[#0E0E0E]" : ""
                }`}
              >
                <p className="font-semibold">{name}</p>
                <p className={`text-[16px] ${light ? "" : SOFT}`}>
                  {hex}, {use}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Before and after */}
        <section className={`${CONTAINER} flex flex-col gap-12 pb-24`}>
          <h2 className={`${H2} max-w-[15em]`}>
            Same jobs, said with more confidence
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-x-10 gap-y-16">
            {COMPARISONS.map(({ title, slug, copy, before, after }) => (
              <article key={slug} className="flex flex-col justify-between gap-7">
                <div className="flex flex-col gap-3.5">
                  <h3 className={H3}>{title}</h3>
                  <p className={`text-pretty ${SOFT}`}>{copy}</p>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
                  <PhoneFigure
                    src={`/assets/divest/${slug}-before.webp`}
                    alt={before}
                    era="before"
                  />
                  <PhoneFigure
                    src={`/assets/divest/${slug}-after.webp`}
                    alt={after}
                    era="after"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Conversion flow */}
        <section className="bg-[#1B1B1B]">
          <div className={`${CONTAINER} flex flex-col gap-16 py-[76px]`}>
            <div className={`${TWO_UP} gap-x-16 gap-y-8`}>
              <h2 className={H2}>Converting crypto, one decision at a time</h2>
              <p className={`text-[20px] text-pretty ${SOFT}`}>
                Crypto sent on the wrong network can’t be recovered. The flow
                had to stay calm while making that risk hard to miss, so each
                screen asks for one thing in plain words.
              </p>
            </div>
            <Image
              src="/assets/divest/conversion-flow.webp"
              alt="Three phones showing the conversion flow: choosing where to send the money, selecting a network, and the wallet address"
              width={2274}
              height={1442}
              sizes="(max-width: 980px) calc(100vw - 3rem), 900px"
              className="h-auto w-full max-w-[900px] self-center"
            />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-8">
              {CONVERSION.map(({ title, copy }) => (
                <div key={title} className="flex flex-col gap-2">
                  <h3 className={`${LABEL} text-[20px]`}>{title}</h3>
                  <p className={`text-pretty ${SOFT}`}>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divest VIP */}
        <section
          className={`${CONTAINER} ${TWO_UP} items-center gap-16 py-[76px]`}
        >
          <div className="flex flex-col gap-6">
            <h2 className={H2}>
              Divest VIP shows the payout before the commitment
            </h2>
            <p className={`text-[20px] text-pretty ${SOFT}`}>
              VIP is for larger conversions. Clients enter an amount and see the
              rate, the payout and the receiving account before they get a
              wallet address.
            </p>
            <p className={`text-[20px] text-pretty ${SOFT}`}>
              If the amount is too small, the message gives the minimum and
              points to the standard flow. The premium feeling comes from
              certainty, not from extra decoration.
            </p>
          </div>
          <Image
            src="/assets/divest/vip.webp"
            alt="Two phones showing a VIP conversion of 25,000 USDT with its expected payout, and a message when the amount is below the minimum"
            width={1578}
            height={1626}
            sizes="(max-width: 588px) calc(100vw - 3rem), 540px"
            className="h-auto w-full max-w-[540px] justify-self-center"
          />
        </section>

        {/* Emails */}
        <section className="bg-[#1B1B1B]">
          <div className={`${CONTAINER} ${TWO_UP} items-center gap-16 py-[76px]`}>
            <Image
              src="/assets/divest/emails.webp"
              alt="Two phones showing emails: Your cash is in your bank account, and Your USD account is ready"
              width={1496}
              height={1523}
              sizes="(max-width: 568px) calc(100vw - 3rem), 520px"
              className="h-auto w-full max-w-[520px] justify-self-center"
            />
            <div className="flex flex-col gap-6">
              <h2 className={H2}>Emails that sound like the same bank</h2>
              <p className={`text-[20px] text-pretty ${SOFT}`}>
                The new look carries through more than 100 email templates, each
                with a mobile version.
              </p>
              <p className={`text-[20px] text-pretty ${SOFT}`}>
                The headline gives the outcome and the figures follow.
                Transaction emails also tell clients what to do if they don’t
                recognise the payment.
              </p>
            </div>
          </div>
        </section>

        {/* Built with Claude */}
        <section className="bg-[#F4F3F8] text-[#0E0E0E]">
          <div className={`${CONTAINER} ${TWO_UP} gap-x-16 gap-y-8 py-[76px]`}>
            <h2 className={H2}>Built with Claude, as a design engineer</h2>
            <div className="flex flex-col gap-5 text-[20px] text-pretty">
              <p>
                I didn’t stop at static mockups. I built the screens with
                Claude, including the states people really meet: empty, loading,
                error and done.
              </p>
              <p>
                Claude helped me build. What to remove, how a warning should
                read and when a screen was finished were still design decisions.
              </p>
            </div>
          </div>
        </section>

        {/* Results. The extra bottom padding clears the fixed dock. */}
        <section className={`${CONTAINER} flex flex-col gap-14 pt-[76px] pb-[136px]`}>
          <h2 className={`${H2} max-w-[16em]`}>
            300,000 users stayed, and Private Banking more than doubled
          </h2>
          <div className={`${TWO_UP} gap-x-16 gap-y-10`}>
            <div className="flex flex-col gap-3">
              <h3 className={`${LABEL} text-[20px]`}>How I read the results</h3>
              <p className={`text-pretty ${SOFT}`}>
                A full rebrand can unsettle existing customers. We kept our
                300,000+ users, and transaction volume stayed above $1 million.
                Private Banking was new, so part of its growth comes from the
                launch itself. I treat it as a good early sign, not proof that
                design alone caused it.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className={`${LABEL} text-[20px]`}>What I’d measure next</h3>
              <p className={`text-pretty ${SOFT}`}>
                How many high-net-worth clients complete a first transaction,
                whether the average conversion gets larger, and how often people
                contact support in the middle of one.
              </p>
            </div>
          </div>
          <p className="border-t border-[#2E2E2E] pt-8 text-[16px] text-[#9D9D9D]">
            Names, balances and rates in the screens are sample data.
          </p>
        </section>
      </main>

      <CaseStudyNav
        nextHref="/work/cardplug"
        projectHref="https://usedivest.com/"
      />
    </>
  );
}
