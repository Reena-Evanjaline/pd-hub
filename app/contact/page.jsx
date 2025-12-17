'use client';

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Send, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";

export default function ContactPage() {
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
        // TODO: Replace with your API / email integration
        console.log("Contact form:", form);
        alert("Thanks! We received your message.");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    };

    return (
        <>
            <Navbar />
            <main className="bg-white">
                {/* Header */}
                <section className="border-b border-slate-200">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18">
                        <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
                            CONTACT
                        </p>
                        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
                            Let’s talk about your project
                        </h1>
                        <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600">
                            Send us your requirement and we’ll respond with next steps. Prefer a
                            call? Share your number and best time.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition"
                            >
                                View Services <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Content */}
                <section className="py-14 sm:py-18">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <div className="grid gap-8 lg:grid-cols-5">
                            {/* Left: Info */}
                            <div className="lg:col-span-2 space-y-4">
                                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-slate-200">
                                            <MapPin className="h-5 w-5 text-emerald-600" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-900">Address</div>
                                            <p className="mt-1 text-sm text-slate-600">
                                                356 Rivonia Boulevard, Edenburg, Johannesburg
                                                14 Howick Street, Paulshof, Sandton

                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50">
                                            <Phone className="h-5 w-5 text-emerald-700" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-900">Phone</div>
                                            <p className="mt-1 text-sm text-slate-600">
                                                079 289 2609

                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-start gap-3">
                                        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50">
                                            <Mail className="h-5 w-5 text-emerald-700" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-900">Email</div>
                                            <p className="mt-1 text-sm text-slate-600">
                                                info@pdenterprise.co.za
                                                eric@pdserve.co.za
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                                    <div className="font-semibold text-slate-900">
                                        What to include
                                    </div>
                                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                                        <li>• Your sector (Buildings / Mining / Oil & Gas / Energy)</li>
                                        <li>• Location & timeline</li>
                                        <li>• Scope + expected outcome</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Right: Form */}
                            <div className="lg:col-span-3">
                                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
                                    <h2 className="text-xl font-bold text-slate-900">
                                        Send a message
                                    </h2>
                                    <p className="mt-2 text-sm text-slate-600">
                                        We typically respond within 1 business day.
                                    </p>

                                    <form onSubmit={onSubmit} className="mt-6 space-y-4">
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="text-sm font-medium text-slate-700">
                                                    Name
                                                </label>
                                                <input
                                                    name="name"
                                                    value={form.name}
                                                    onChange={onChange}
                                                    className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                                                    placeholder="Your name"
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
                                                    Subject
                                                </label>
                                                <input
                                                    name="subject"
                                                    value={form.subject}
                                                    onChange={onChange}
                                                    className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                                                    placeholder="How can we help?"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm font-medium text-slate-700">
                                                Message
                                            </label>
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={onChange}
                                                rows={6}
                                                className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
                                                placeholder="Tell us about your project..."
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
                                        >
                                            Send Message <Send className="ml-2 h-4 w-4" />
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
