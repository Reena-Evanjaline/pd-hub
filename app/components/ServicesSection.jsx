import Link from "next/link";
import { ArrowRight, Building2, Pickaxe, Zap, Wheat, Check } from "lucide-react";

const SERVICES = [
  {
    title: "Buildings & Establishments",
    icon: Building2,
    items: [
      "Settlement Master plans.",
      "Architectural concepts & designs.",
      "Interior designs and Engineering.",
      "Site works and management.",
    ],
    href: "/services/buildings-establishments",
  },
  {
    title: "Mining and Oil & Gas",
    icon: Pickaxe,
    items: [
      "Audits, surveys, and due diligence.",
      "Geological & Geophysical co-ord.",
      "Exploration service coordination.",
      "Process and Engineering services.",
    ],
    href: "/services/mining-oil-gas",
  },
  {
    title: "Energy Business",
    icon: Zap,
    items: [
      "Electrical Network plans & design.",
      "Renewable technology selection.",
      "PPA & PLA analysis & arrangement.",
      "Energy System Optimization.",
    ],
    href: "/services/energy-business",
  },
  {
    title: "Food Production Systems",
    icon: Wheat,
    items: [
      "Primary agricultural services.",
      "Aquaculture & Agro-processing.",
      "Food retailing & related services.",
      "Distribution and logistics systems.",
    ],
    href: "/services/food-production-systems",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            OUR EXPERTISE
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Areas of Activity
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Clean, structured service areas with quick access to details.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-200"
            >
              {/* Subtle gradient header */}
              <div className="relative p-6 pb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-white" />
                <div className="relative">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-slate-200 shadow-sm">
                      <s.icon className="h-6 w-6 text-emerald-700" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold text-slate-900">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Key services included
                      </p>
                    </div>
                  </div>
                </div>

                {/* consistent top bar */}
                <div className="absolute left-0 top-0 h-1 w-full bg-emerald-600" />
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-slate-200/70" />

              {/* Body */}
              <div className="flex-1 p-6 pt-5">
                <ul className="space-y-3 text-sm text-slate-700">
                  {s.items.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 border border-emerald-100">
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      </span>
                      <span className="leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-6 pb-6">
                <span className="text-sm font-semibold text-emerald-700">
                  View details
                </span>
                <ArrowRight className="h-4 w-4 text-emerald-700 transition-transform group-hover:translate-x-1" />
              </div>

              {/* Hover ring */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-0 ring-emerald-200 transition group-hover:ring-2" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
