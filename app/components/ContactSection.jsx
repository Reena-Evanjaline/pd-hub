'use client';

import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: handle submit (email / API / database)
    console.log("Contact form:", form);
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
            GET IN TOUCH
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            CONTACT 
          </h2>
        </div>

        {/* Content */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: Contact info */}
          <div>
            <h3 className="text-3xl font-extrabold text-slate-900">
              Contact Information
            </h3>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Contact description placeholder. Add information about how to reach
              your company here.
            </p>

            <div className="mt-10 space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                  <MapPin className="h-6 w-6 text-emerald-600" />
                </span>
                <div>
                  <p className="text-lg font-bold text-slate-900">Address</p>
                  <p className="mt-1 text-base text-slate-600">
                    356 Rivonia Boulevard, Edenburg, Johannesburg
                    14 Howick Street, Paulshof, Sandton
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                  <Phone className="h-6 w-6 text-emerald-600" />
                </span>
                <div>
                  <p className="text-lg font-bold text-slate-900">Phone</p>
                  <p className="mt-1 text-base text-slate-600">079 289 2609</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                  <Mail className="h-6 w-6 text-emerald-600" />
                </span>
                <div>
                  <p className="text-lg font-bold text-slate-900">Email</p>
                  <p className="mt-1 text-base text-slate-600">info@pdenterprise.co.za</p>
                  <p className="mt-1 text-base text-slate-600">eric@pdserve.co.za</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <form onSubmit={onSubmit} className="space-y-7">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="your@email.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Phone
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="Your phone"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={onChange}
                    placeholder="Subject"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Your message..."
                  rows={8}
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 text-base font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
