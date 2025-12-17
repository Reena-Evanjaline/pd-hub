'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Send, CheckCircle2 } from 'lucide-react';
import SiteFooter from '../components/SiteFooter';
import Navbar from '../components/Navbar';

const SECTORS = [
  'Buildings & Establishments',
  'Mining and Oil & Gas',
  'Energy Businesses',
  'Other',
];

const TIMELINES = ['Immediate', '1–3 Months', '3–6 Months', '6+ Months'];

export default function GetStartedPage() {
  const [form, setForm] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    sector: SECTORS[0],
    timeline: TIMELINES[1],
    budget: '',
    message: '',
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to your API / email
    console.log('GET STARTED:', form);
    alert('Thanks! Your request has been submitted.');
    setForm({
      company: '',
      name: '',
      email: '',
      phone: '',
      sector: SECTORS[0],
      timeline: TIMELINES[1],
      budget: '',
      message: '',
    });
  };

  return (
    <>
    <Navbar />
    <main className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            GET STARTED
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Tell us what you need — we’ll respond with next steps
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600">
            Share your project details and preferred timeline. We’ll propose a
            clear scope and engagement approach.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition"
            >
              View Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
            >
              Contact Instead
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: benefits */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-lg font-bold text-slate-900">
                  What happens next?
                </h2>
                <div className="mt-4 space-y-3">
                  {[
                    'We review your requirement',
                    'We clarify scope (if needed)',
                    'You receive a plan + proposal',
                    'We start delivery with reporting',
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <p className="text-sm text-slate-700">{t}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900">Good to include</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Sector + location</li>
                  <li>• Timeline and key milestones</li>
                  <li>• Current challenges / risks</li>
                  <li>• Expected outcome</li>
                </ul>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900">
                  Request a proposal
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Fill the form below. We’ll get back shortly.
                </p>

                <form onSubmit={onSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Company / Organization
                      </label>
                      <input
                        name="company"
                        value={form.company}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                        placeholder="Company name"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Your Name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                        placeholder="Full name"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                        placeholder="you@company.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Phone (optional)
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                        placeholder="+27..."
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Sector
                      </label>
                      <select
                        name="sector"
                        value={form.sector}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200 bg-white"
                      >
                        {SECTORS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700">
                        Timeline
                      </label>
                      <select
                        name="timeline"
                        value={form.timeline}
                        onChange={onChange}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200 bg-white"
                      >
                        {TIMELINES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">
                      Budget Range (optional)
                    </label>
                    <input
                      name="budget"
                      value={form.budget}
                      onChange={onChange}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                      placeholder="e.g., ZAR 50k – 150k"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      rows={6}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                      placeholder="Describe your requirement..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
                  >
                    Submit Request <Send className="ml-2 h-4 w-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    By submitting, you agree to be contacted regarding your
                    request.
                  </p>
                </form>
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
