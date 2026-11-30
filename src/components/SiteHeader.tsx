"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/people", label: "People" },
  { href: "/join", label: "Join Us" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      {/* Institution line */}
      <div className="lg-wrap flex flex-wrap justify-between gap-x-4 gap-y-1 pt-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        <a href="https://www.nus.edu.sg" target="_blank" rel="noreferrer" className="hover:underline">
          National University of Singapore
        </a>
        <a href="https://ids.nus.edu.sg" target="_blank" rel="noreferrer" className="hover:underline">
          Institute of Data Science
        </a>
      </div>

      {/* Floating glass navigation */}
      {/* Sticky from tablet width up; on a phone the wrapped nav is too tall to keep on screen. */}
      <header className="lg-wrap z-50 pt-3.5 md:sticky md:top-3">
        <div className="lg lg-still flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-[32px] py-2 pl-6 pr-2 sm:rounded-full">
          <Link href="/" className="flex items-center gap-3.5 no-underline">
            <span className="text-[28px] font-bold leading-none tracking-[-0.055em]">
              IDSec<span className="text-glow">.</span>
            </span>
            <span aria-hidden className="h-[26px] w-px bg-line" />
            <span className="text-[12px] leading-[1.35] text-muted">
              <span className="font-semibold text-ink">Security Group</span>
              <br />
              AI Security · AI for Security
            </span>
          </Link>

          <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
            {nav.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`lg-btn lg-btn-nav ${active ? "is-active font-medium" : ""}`}
                >
                  {n.label}
                </Link>
              );
            })}
            <ThemeToggle />
          </nav>
        </div>
      </header>
    </>
  );
}
