import { header } from "../data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0b1116]/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight text-[#f5fbff]"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
        >
          <span className="grid h-7 w-7 place-items-center rounded-[0.625rem] bg-[#00ede3] text-sm font-bold text-[#050a0d]">
            C
          </span>
          <span>{header.brand}</span>
        </a>
        <a
          href={header.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-[0.625rem] bg-[#00ede3] px-4 py-2 text-sm font-semibold text-[#050a0d] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ede3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1116]"
        >
          {header.ctaLabel}
        </a>
      </div>
    </header>
  );
}
