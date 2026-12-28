import { experience } from "../data";

export default function Experience() {
  return (
    <section className="border-t border-white/10 py-20 md:py-28">
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#f5fbff] md:text-4xl">
        {experience.heading}
      </h2>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experience.roles.map((item) => (
          <li
            key={item.role}
            className="rounded-[1.125rem] border border-white/10 bg-[#0d1519] p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[#00ede3]/40"
          >
            <h3 className="text-base font-semibold leading-snug text-[#f5fbff]">
              {item.role}:
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#91a1aa]">
              {item.detail}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#91a1aa] sm:text-base">
        <span className="font-medium text-[#f5fbff]">{experience.whyPrefix}</span>{" "}
        {experience.why}
      </p>
    </section>
  );
}
