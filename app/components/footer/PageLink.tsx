"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LiquidLink from "../liquid/LiquidLink";

/** A link to one of the pages the footer sits on. From that page itself it
    glides back up to the start. */
export default function PageLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: string;
}) {
  const pathname = usePathname();

  if (pathname !== href)
    return (
      <LiquidLink href={href} className={className}>
        {children}
      </LiquidLink>
    );
  return (
    <Link
      href={href}
      aria-current="page"
      onNavigate={(event) => {
        event.preventDefault();
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
