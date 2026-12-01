"use client";

import { useState } from "react";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";

const links = [
  { label: "Dealers", href: "#who" },
  { label: "Engines", href: "#engines" },
  { label: "The lot", href: "#lot" },
  { label: "Everything", href: "#index" },
  { label: "Value", href: "#roi" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useNavbarScroll();

  return (
    <header
      id="navbar"
      className="nav-before-trigger fixed inset-x-0 top-0 z-[1000] w-full border-b border-white/10 bg-[#050507]/80 px-[max(16px,3.5vw)] backdrop-blur-xl transition-transform duration-300"
    >
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-6">
        <a
          href="#hero"
          aria-label="Auto Forge LLC, back to top"
          className="flex shrink-0 items-center gap-3 no-underline"
          onClick={() => setMenuOpen(false)}
        >
          <svg
            viewBox="0 0 32 32"
            width="32"
            height="32"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M3 28 16 4l13 24M9.5 21h13"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="m16 9 1.7 3.5 3.5 1.5-3.5 1.7-1.7 3.5-1.7-3.5-3.5-1.7 3.5-1.5z"
              fill="#B30E1C"
            />
          </svg>
          <span className="font-bebas text-lg tracking-[0.12em] text-white">
            Auto Forge
            <small className="mt-1 block font-grotesk text-[9px] tracking-[0.3em] text-white/45">
              LLC
            </small>
          </span>
        </a>

        <nav
          id="navbar-menu"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-0 border-b border-white/10 px-6 py-3 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0`}
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="border-b border-white/5 py-3 font-grotesk text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 no-underline transition-colors hover:text-white md:border-0 md:py-2"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#login"
            className="hidden rounded-md border border-white/20 px-4 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 no-underline transition hover:border-white/50 hover:text-white sm:inline-flex"
          >
            Client login
          </a>
          <a
            href="#lead-request"
            className="hidden rounded-md border border-[#B30E1C]/70 bg-[#B30E1C] px-5 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white no-underline transition hover:bg-[#d11a2a] sm:inline-flex"
          >
            Request demo
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded border border-white/20 bg-transparent md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="h-[2px] w-[18px] bg-white" />
            <span className="h-[2px] w-[18px] bg-white" />
            <span className="h-[2px] w-[18px] bg-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
