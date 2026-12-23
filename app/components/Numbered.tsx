/** A project's number in a ring, sized to sit beside display type. */
export default function Numbered({ children }: { children: number }) {
  return (
    <span
      aria-hidden
      className="ml-[0.12em] inline-flex size-[1.5em] items-center justify-center rounded-full border-[0.08em] border-current align-[0.4em] text-[0.42em] leading-none font-medium text-cv-select"
    >
      {children}
    </span>
  );
}
