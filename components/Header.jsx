"use client";

import { useEffect, useState } from "react";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";

const logoStyles = `
@keyframes iconFlipIn {
  0% { transform: rotateY(-180deg) scale(0.5); opacity: 0; }
  100% { transform: rotateY(0deg) scale(1); opacity: 1; }
}
@keyframes logoZoom {
  0% { transform: scale(1); }
  40% { transform: scale(1.18); }
  100% { transform: scale(1); }
}
@keyframes bgGlowFlash {
  0% { opacity: 0; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 0; transform: scale(1.3); }
}
.logo-svg-wrap { perspective: 800px; }
.logo-image-anim {
  transform-origin: 50% 50%;
  animation: iconFlipIn 0.85s cubic-bezier(0.22,1,0.36,1) forwards;
}
.logo-zoom-anim {
  animation: logoZoom 0.7s cubic-bezier(0.34,1.56,0.64,1) 1.65s forwards;
}
.logo-bg-glow {
  position: absolute;
  inset: -8px;
  border-radius: 12px;
  background: radial-gradient(ellipse at center, rgba(179,14,28,0.6) 0%, rgba(179,14,28,0) 70%);
  opacity: 0;
  pointer-events: none;
  animation: bgGlowFlash 1s ease-out 1.65s forwards;
}
`;

const links = [
  { label: "Dealers", href: "#who" },
  { label: "Engines", href: "#engines" },
  { label: "The lot", href: "#lot" },
  { label: "Everything", href: "#index" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoAnimated, setLogoAnimated] = useState(false);
  useNavbarScroll();

  useEffect(() => {
    const timeout = window.setTimeout(() => setLogoAnimated(true), 1100);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <header
      id="navbar"
      className="nav-before-trigger fixed inset-x-0 top-0 z-[1000] w-full border-b border-white/10 bg-[#050507]/80 px-[max(16px,3.5vw)] backdrop-blur-xl transition-transform duration-300"
    >
      <style>{logoStyles}</style>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 py-3">
        <a
          href="#hero"
          aria-label="Auto Forge LLC, back to top"
          className="logo-svg-wrap relative flex h-[70px] w-[200px] shrink-0 items-center no-underline"
          onClick={() => setMenuOpen(false)}
        >
          {logoAnimated && <span className="logo-bg-glow" />}
          <span
            role="img"
            aria-label="Auto Forge LLC"
            className={
              logoAnimated ? "logo-image-anim logo-zoom-anim" : "opacity-0"
            }
            style={{
              backgroundImage: "url('logo.svg')",
              backgroundPosition: "left",
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
              height: 70,
              width: 200,
            }}
          />
        </a>

        <nav
          id="navbar-menu"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex bg-black" : "hidden"} absolute left-0 right-0 top-full flex-col gap-0 border-b border-white/10 px-6 py-3 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0 z-1`}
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
          <div className="flex flex-col gap-3 border-t border-white/10 py-4 md:hidden">
            <a
              href="#login"
              className="inline-flex justify-center rounded-md border border-white/20 px-4 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 no-underline transition hover:border-white/50 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Client login
            </a>
            <a
              href="#lead-request"
              className="inline-flex justify-center rounded-md border border-[#B30E1C]/70 bg-[#B30E1C] px-5 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white no-underline transition hover:bg-[#d11a2a]"
              onClick={() => setMenuOpen(false)}
            >
              Request demo
            </a>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#login"
            className="hidden rounded-md border border-white/20 px-4 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white/75 no-underline transition hover:border-white/50 hover:text-white md:inline-flex"
          >
            Client login
          </a>
          <a
            href="#lead-request"
            className="hidden rounded-md border border-[#B30E1C]/70 bg-[#B30E1C] px-5 py-3 font-grotesk text-[10px] font-bold uppercase tracking-[0.14em] text-white no-underline transition hover:bg-[#d11a2a] md:inline-flex"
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
