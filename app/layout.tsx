import type { Metadata } from "next";
import { Bricolage_Grotesque, Ubuntu, Work_Sans } from "next/font/google";
import Loader from "./components/loader/Loader";
import { LOADER_GATE } from "./components/loader/gate";
import "./globals.css";

/* Headings, across the whole site. */
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

/* Everything else. */
const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

/* Used only by the Bitcoin Transcripts logotype. */
const ubuntu = Ubuntu({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["700"],
  variable: "--font-ubuntu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Afolabi Oluwatobiloba — Senior Product Designer",
  description:
    "Senior Product Designer with 5 years of experience crafting intuitive, data-driven web and mobile experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${workSans.variable} ${ubuntu.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Resolve the theme before the first paint so the page never flashes
          // light before switching to dark.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: LOADER_GATE }} />
      </head>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
