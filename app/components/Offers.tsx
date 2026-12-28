import { offersSection } from "../data";

export default function Offers() {
  const mailto = `mailto:${offersSection.email}`;

  return (
    <section className="border-t border-white/10 py-20 md:py-28">
      <h2 className="text-3xl font-semibold tracking-tight text-[#f5fbff] md:text-4xl">
        {offersSection.heading}
      </h2>
      <p className="mt-3 text-sm text-[#91a1aa]">{offersSection.headingNote}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {offersSection.items.map((offer, index) => (
          <div
            key={offer.name}
            className="flex flex-col rounded-[1.125rem] border border-white/10 bg-[#0d1519] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#00ede3]/40"
          >
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#00ede3]">
              {index + 1}.
            </span>
            <h3 className="mt-2 text-lg font-semibold text-[#f5fbff]">
              {offer.name}:
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#91a1aa]">
              {offer.detail}
            </p>
            <a
              href={mailto}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-[0.625rem] bg-[#00ede3] px-4 py-2 text-sm font-semibold text-[#050a0d] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ede3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1116]"
            >
              {offersSection.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
