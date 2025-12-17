import Link from "next/link";
import {
  ClipboardList,
  LineChart,
  ShieldCheck,
  Hammer,
  Factory,
  Zap,
  ArrowRight,
} from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import Navbar from "../components/Navbar";

const SERVICES = [
  {
    icon: ClipboardList,
    title: "Project Planning & Delivery",
    desc: "Scope definition, scheduling, reporting, stakeholder coordination, and delivery tracking.",
  },
  {
    icon: LineChart,
    title: "Performance & Analytics",
    desc: "Dashboards, KPIs, progress reviews, and decision-ready reporting for leadership.",
  },
  {
    icon: ShieldCheck,
    title: "Risk, Compliance & Documentation",
    desc: "Risk registers, governance support, document control, and audit-ready processes.",
  },
  {
    icon: Hammer,
    title: "Buildings & Establishments",
    desc: "Support for built environment projects: planning, oversight, and quality assurance.",
  },
  {
    icon: Factory,
    title: "Mining & Oil & Gas",
    desc: "Operational support, project controls, and practical improvements in complex sites.",
  },
  {
    icon: Zap,
    title: "Energy Businesses",
    desc: "Program support, performance tracking, and structured reporting for energy operations.",
  },
];

export default function ServicesPage() {
  return (
    <>
    <Navbar />
    <main className="bg-white">
      {/* Hero */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            SERVICES
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Services that help your projects move faster
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600">
            Choose a clear scope and we’ll support your team with structured
            delivery, clean reporting, and operational clarity.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
            >
              Request a Call <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition"
            >
              Learn About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50">
                  <s.icon className="h-5 w-5 text-emerald-700" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Engagement Models */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Advisory",
                desc: "Short engagements to clarify scope, plan delivery, and set governance.",
              },
              {
                title: "Project Support",
                desc: "Ongoing support for delivery tracking, reporting, risk, and stakeholder management.",
              },
              {
                title: "Performance Reviews",
                desc: "Monthly/quarterly reviews with KPIs, insights, and improvement plans.",
              },
            ].map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h4 className="font-semibold text-slate-900">{b.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Need a custom scope?
                </h3>
                <p className="mt-1 text-slate-600">
                  Share your requirements and we’ll propose the best approach.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
              >
                Contact Us <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
