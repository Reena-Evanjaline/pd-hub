import Image from "next/image";
import { Check } from "lucide-react";

export default function AboutSection() {
  const points = ["Buildings & Establishments", "Mining and Oil & Gas", "Energy Businesses "];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-emerald-600">
              ABOUT US
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Who We Are
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              We are a Development Consultancy practice based in
              South Africa, with a regional and international focus. Our
              activities center around the creation and augmenting of
              infrastructure. We have started several developments, over
              a few economic sectors in the SADC region. Our adaptive
              approach to problem solving relies on regional
              collaborative professional networks that we continuously
              grow, as our footprint widens. All our activities include the
              full spectrum of contract administration.
            </p>



            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50">
                    <Check className="h-4 w-4 text-emerald-600" />
                  </span>
                  <span className="text-base font-semibold text-slate-900">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right (Image card) */}
          <div className="lg:justify-self-end w-full max-w-xl">
            <div className="overflow-hidden rounded-3xl border border-emerald-100 shadow-2xl">
              <Image
                src="/images/about.png"
                alt="About"
                width={1400}
                height={900}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
