import Link from "next/link";
import { Award, Target, Users, ShieldCheck, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";

export default function AboutPage() {
  return (
    <>
    <Navbar />
    <main className="bg-white">
      {/* Hero */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            ABOUT PD HUB
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Practical consulting for real-world projects
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600">
            PD Hub is a development consultancy practice with a regional and
            international focus. We support clients in planning, delivery,
            compliance, and performance across Buildings & Establishments,
            Mining and Oil & Gas, and Energy businesses.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
            >
              View Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-5 md:grid-cols-4">
            {[
              {
                icon: Target,
                title: "Outcome driven",
                desc: "Clear scope, measurable deliverables, on-time execution.",
              },
              {
                icon: Users,
                title: "Client-first",
                desc: "We work closely with your team from discovery to delivery.",
              },
              {
                icon: ShieldCheck,
                title: "Risk & compliance",
                desc: "Documentation, governance, and safety-aware planning.",
              },
              {
                icon: Award,
                title: "Quality focus",
                desc: "Process improvement with practical tools and reporting.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <c.icon className="h-5 w-5 text-emerald-600" />
                <h3 className="mt-3 font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900">Our mission</h2>
              <p className="mt-3 text-slate-600">
                To help clients deliver projects and operations efficiently with
                disciplined planning, accurate reporting, and hands-on support.
              </p>

              <h3 className="mt-7 text-base font-semibold text-slate-900">
                What we believe
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• Clarity beats complexity</li>
                <li>• Data-backed decisions reduce risk</li>
                <li>• Quality and safety are non-negotiable</li>
                <li>• Strong communication drives delivery</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">
                How we work
              </h2>
              <div className="mt-4 space-y-4">
                {[
                  {
                    step: "01",
                    title: "Discover",
                    desc: "Understand objectives, constraints, stakeholders, and success metrics.",
                  },
                  {
                    step: "02",
                    title: "Plan",
                    desc: "Define scope, timelines, risks, resources, and governance.",
                  },
                  {
                    step: "03",
                    title: "Deliver",
                    desc: "Execute with structured reporting, escalation paths, and quality control.",
                  },
                  {
                    step: "04",
                    title: "Improve",
                    desc: "Capture learnings and optimize processes for the next phase.",
                  },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white">
                      {s.step}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">
                        {s.title}
                      </div>
                      <div className="text-sm text-slate-600">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
                >
                  Talk to our team <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
    </>
  );
}
