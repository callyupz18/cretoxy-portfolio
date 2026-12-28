import { howWeWork } from "../data";

export default function HowWeWork() {
  return (
    <section className="border-t border-white/10 py-20 md:py-28">
      <h2 className="text-3xl font-semibold tracking-tight text-[#f5fbff] md:text-4xl">
        {howWeWork.heading}
      </h2>
      <ol className="mt-8 flex flex-wrap items-center gap-y-3">
        {howWeWork.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3">
            <span className="rounded-[0.625rem] border border-white/10 bg-[#162126] px-3 py-2 text-sm text-[#f5fbff]">
              {step}
            </span>
            {index < howWeWork.steps.length - 1 ? (
              <span aria-hidden="true" className="text-[#91a1aa]">
                &gt;
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-[1.125rem] border border-white/10 bg-[#0d1519] p-6">
          <h3 className="text-sm font-semibold text-[#00ede3]">
            {howWeWork.youGetPrefix}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#91a1aa]">
            {howWeWork.youGet}
          </p>
        </div>
        <div className="rounded-[1.125rem] border border-white/10 bg-[#0d1519] p-6">
          <h3 className="text-sm font-semibold text-[#00ede3]">
            {howWeWork.weNeedPrefix}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#91a1aa]">
            {howWeWork.weNeed}
          </p>
        </div>
      </div>
    </section>
  );
}
