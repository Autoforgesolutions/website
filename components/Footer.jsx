const FOOTER_LINKS = [
  ["Dealers", "#who"],
  ["Engines", "#engines"],
  ["The lot", "#lot"],
  ["Everything", "#index"],
  ["Client login", "#login"],
  ["Demo", "#lead-request"],
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050507] px-6 py-8 text-white md:px-12">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <a href="#hero" aria-label="Auto Forge LLC, back to top" className="flex shrink-0 items-center gap-3 no-underline">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
              <path d="M3 28 16 4l13 24M9.5 21h13" fill="none" stroke="#c4cad4" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="m16 9 1.7 3.5 3.5 1.5-3.5 1.7-1.7 3.5-1.7-3.5-3.5-1.7 3.5-1.5z" fill="#B30E1C" />
            </svg>
            <span className="font-bebas text-lg tracking-[0.12em] text-white">
              Auto Forge
              <small className="mt-1 block font-grotesk text-[9px] tracking-[0.3em] text-white/45">LLC</small>
            </span>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {FOOTER_LINKS.map(([label, href]) => (
              <a key={label} href={href} className="font-grotesk text-[10px] uppercase tracking-[0.16em] text-white/40 no-underline transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p className="border-t border-white/[0.07] pt-5 font-grotesk text-[10px] leading-5 text-white/30">
          © {year} Auto Forge LLC. Examples, dealers, lenders and figures on this page are illustrative.
          {" "}Contact: <a className="text-white/50 underline decoration-white/15 underline-offset-2 hover:text-white/75" href="mailto:chance@autoforgesolutions.com">chance@autoforgesolutions.com</a>
        </p>
      </div>
    </footer>
  );
}
