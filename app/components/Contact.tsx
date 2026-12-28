import { contact } from "../data";

export default function Contact() {
  return (
    <section className="border-t border-white/10 py-20 md:py-28">
      <h2 className="text-3xl font-semibold tracking-tight text-[#f5fbff] md:text-4xl">
        {contact.heading}
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {contact.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="flex min-h-11 w-full items-center justify-between gap-4 rounded-[1.125rem] border border-white/10 bg-[#0d1519] px-6 py-4 text-base font-medium text-[#f5fbff] transition-colors hover:border-[#00ede3]/40 hover:text-[#00ede3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ede3]"
            >
              <span className="min-w-0 break-words">{link.label}</span>
              <span aria-hidden="true" className="shrink-0 text-[#00ede3]">
                &rarr;
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
