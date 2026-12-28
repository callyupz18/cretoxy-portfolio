import { hero } from "../data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0d1519]/60 px-3 py-1 text-xs text-[#91a1aa] backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00ede3]" aria-hidden="true" />
        {hero.eyebrow}
      </div>
      <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-[#f5fbff] md:text-6xl">
        {hero.tagline[0]} {hero.tagline[1]}
      </h1>
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#91a1aa] sm:text-base">
        <span className="font-medium text-[#f5fbff]">{hero.badgesLabel}</span>{" "}
        {hero.badges.join(" | ")}
      </p>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#91a1aa] sm:text-base">
        <span className="font-medium text-[#f5fbff]">{hero.noteLabel}</span>{" "}
        {hero.note[0]} {hero.note[1]}
      </p>
    </section>
  );
}
