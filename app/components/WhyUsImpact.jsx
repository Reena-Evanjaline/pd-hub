import { Briefcase, Users, HandCoins, ArrowRight } from "lucide-react";

const REASONS = [
  {
    title: "Wide Industry Experience",
    desc: "We offer services in a wide range of economic sectors, and we have partners and associates in various interrelated fields organised under one roof for the expediting of assignments.",
    Icon: Briefcase,
  },
  {
    title: "Diverse Consulting Expertise",
    desc: "Each assignment often involves diverse skills which are difficult to have in one organization. We aid our clients in this effort, by managing various disciplines, hence mitigating undue risk.",
    Icon: Users,
  },
  {
    title: "Value Creation",
    desc: "We work closely with our clients to create infrastructure that is vital to their business. We provide support throughout the development cycle and lead our clients to successful outcomes.",
    Icon: HandCoins,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            WHY PD HUB
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Practical expertise, structured delivery, and outcomes you can measure.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REASONS.map(({ title, desc, Icon }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Top accent bar (same color) */}
              <div className="absolute left-0 top-0 h-1 w-full bg-emerald-600" />

              {/* Icon */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-100">
                  <Icon className="h-6 w-6 text-emerald-700" />
                </div>
                <h3 className="text-lg font-extrabold leading-tight text-slate-900">
                  {title}
                </h3>
              </div>

              {/* Text */}
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {desc}
              </p>

              {/* Footer */}
              <div className="mt-6 inline-flex items-center text-sm font-semibold text-emerald-700">
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>

              {/* Soft glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-100/40 blur-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
