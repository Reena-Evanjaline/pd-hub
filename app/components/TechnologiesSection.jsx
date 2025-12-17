import { Sun, Wind, Battery } from "lucide-react";

const ITEMS = [
  {
    title: "Wide Industry Experience",
    desc: "We offer services in a wide range of economic sectors, and we have partners and associates in various interrelated fields organised under one roof for the expediting of assignments.",
    Icon: Sun,
  },
  {
    title: "Diverse Consulting Expertise",
    desc: "Each assignment often involves diverse skills which are difficult to have in one organization. We aid our clients in this effort, by managing various disciplines, hence mitigating undue risk.",
    Icon: Wind,
  },
  {
    title: "Value Creation",
    desc: "We work closely with our clients to create infrastructure that is vital to their business. We provide support throughout the development cycle and lead our clients to successful outcomes.",
    Icon: Battery,
  },
];

export default function TechnologiesSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            WHAT WE OFFER
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Why teams choose PD Hub
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Clear capability, structured execution, and measurable outcomes.
          </p>
        </div>

        {/* Timeline / list layout (no cards) */}
        <div className="mt-14">
          <div className="relative mx-auto max-w-4xl">
            {/* vertical line */}
            <div className="absolute left-6 top-0 h-full w-px bg-slate-200" />

            <div className="space-y-10">
              {ITEMS.map(({ title, desc, Icon }, idx) => (
                <div key={title} className="relative flex gap-6 pl-2">
                  {/* dot + icon */}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white ring-1 ring-slate-200 shadow-sm">
                    <Icon className="h-6 w-6 text-emerald-700" />
                  </div>

                  {/* text */}
                  <div className="pt-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-emerald-700">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-900">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-3 text-lg leading-relaxed text-slate-600">
                      {desc}
                    </p>

                    {/* subtle divider */}
                    {idx !== ITEMS.length - 1 && (
                      <div className="mt-8 h-px w-full bg-slate-200" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
