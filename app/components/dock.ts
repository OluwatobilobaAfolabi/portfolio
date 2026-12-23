/*
 * The floating tool dock shared by the home page and the case studies. Controls
 * grow evenly to fill the bar (never below their own label), so the spacing
 * stays balanced whatever the labels are; dividers split it into groups.
 *
 * The bar is smoked glass. It stays dark in both themes, and its tint is strong
 * enough that white labels keep at least 7:1 even over a pure white page.
 */
export const DOCK =
  "fixed bottom-6 left-1/2 z-50 flex w-[880px] max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-1 rounded-[16px] border border-white/15 bg-[#15171c]/75 p-1.5 backdrop-blur-xl backdrop-saturate-150 [@media(prefers-reduced-transparency:reduce)]:bg-[#15171c] sm:gap-1.5 sm:p-2 shadow-[0_4px_16px_rgba(0,0,0,0.16)]";

const TOOL =
  "flex h-12 min-w-max flex-1 items-center justify-center gap-2 rounded-[11px] px-2.5 text-[14px] max-[359px]:px-2 sm:px-3 font-semibold whitespace-nowrap";

export const TOOL_IDLE = `${TOOL} text-white transition-colors hover:bg-white/10`;
export const TOOL_ACTIVE = `${TOOL} bg-cv-select-fill text-white transition-opacity hover:opacity-90`;
export const TOOL_DISABLED = `${TOOL} cursor-not-allowed text-white/60`;

export const DIVIDER = "mx-0.5 block h-6 w-px shrink-0 bg-white/20 sm:mx-1.5";
