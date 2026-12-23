import type { Poster, Title } from "./paint";

/**
 * What melts on the way into each case study when there is no project card to
 * take the artwork from: the home page's links, and Next in a case study.
 */
export const POSTERS: Record<string, Poster> = {
  "/work/divest": {
    src: "/assets/divest/rebrand-hero.webp",
    background: "#0E0E0E",
  },
  "/work/cardplug": { src: "/assets/liquid/cardplug.webp" },
  "/work/viciad": { src: "/assets/viciad/home.webp" },
  "/work/transcripts": { src: "/assets/liquid/transcripts.webp" },
  "/work/zeus": { src: "/assets/liquid/zeus.webp" },
};

/** The pages that are not projects melt their own name instead. */
export const TITLES: Record<string, Title> = {
  "/": { lines: [{ text: "TA", weight: 800 }] },
  "/projects": {
    lines: [
      { text: "SELECTED", weight: 700 },
      { text: "WORKS", weight: 300 },
    ],
  },
};
