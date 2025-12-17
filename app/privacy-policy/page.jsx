import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import Navbar from "../components/Navbar";

export default function PrivacyPolicyContent() {
  return (
    <>
    <Navbar />
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 text-slate-800">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Who we are</h2>
          <p className="mt-3 leading-relaxed">
            PD Hub (“we”, “us”, “our”) provides infrastructure development and
            related services. This policy explains what information we collect,
            how we use it, and the choices you have.
          </p>

          <div className="mt-4 space-y-1 text-sm text-slate-700">
            <div>
              <span className="font-semibold">Website:</span>{" "}
              <Link
                href="https://pdenterprise.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                pdenterprise.co.za
              </Link>
            </div>
            <div>
              <span className="font-semibold">Email:</span>{" "}
              <Link
                href="mailto:info@pdenterprise.co.za"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                info@pdenterprise.co.za
              </Link>
            </div>
            <div>
              <span className="font-semibold">Phone:</span>{" "}
              <Link
                href="tel:+27792892609"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                079 289 2609
              </Link>
            </div>
            <div>
              <span className="font-semibold">Office:</span>{" "}
              <Link
                href="https://www.google.com/maps/search/?api=1&query=356%20Rivonia%20Boulevard%2C%20Edenburg%2C%20Johannesburg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                356 Rivonia Boulevard, Edenburg, Johannesburg
              </Link>{" "}
              &amp;{" "}
              <Link
                href="https://www.google.com/maps/search/?api=1&query=14%20Howick%20Street%2C%20Paulshof%2C%20Sandton%2C%20Johannesburg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                14 Howick Street, Paulshof, Sandton, Johannesburg
              </Link>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Information we collect</h2>
          <div className="mt-3 space-y-3 leading-relaxed">
            <div>
              <span className="font-semibold">Details you provide</span> – for example
              your name, email, phone, company and message when you contact us or
              complete a form.
            </div>
            <div>
              <span className="font-semibold">Service interest</span> – the services
              you select (e.g. Due Diligence, Business Planning) so we can respond
              accurately.
            </div>
            <div>
              <span className="font-semibold">Basic usage data</span> – pages visited,
              time on page, device and browser type, and general location
              (city/country).
            </div>
            <div>
              <span className="font-semibold">Business records</span> – emails,
              proposals and notes if we work together.
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">How we use your information</h2>
          <div className="mt-3 space-y-2 leading-relaxed">
            <div>• To respond to enquiries and provide information you request.</div>
            <div>• To prepare proposals and deliver our services.</div>
            <div>• To improve our website and understand what content is useful.</div>
            <div>• To communicate important updates about our services.</div>
            <div>• To protect our website and prevent abuse.</div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Cookies &amp; analytics</h2>
          <p className="mt-3 leading-relaxed">
            We use cookies to run the site and understand how it’s used (for example,
            via Google Analytics). Cookies are small files stored on your device.
            You can block or delete cookies in your browser settings if you prefer.
          </p>
          <p className="mt-3 leading-relaxed">
            If you don’t want your visits measured by analytics, you can also use the{" "}
            <Link
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
            >
              Google Analytics opt-out add-on
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Sharing your information</h2>
          <p className="mt-3 leading-relaxed">
            We don’t sell your information. We may share it with trusted providers who
            help us operate our website, communicate with you, or deliver our services
            (for example, web hosting, email, and analytics). These providers are only
            allowed to use your information to support us.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">How long we keep information</h2>
          <p className="mt-3 leading-relaxed">
            We keep information only as long as needed for the purposes described above
            or as required for normal business and record-keeping. If you’d like us to
            delete information you’ve provided, contact us and we’ll help if we’re able
            to do so.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">How we protect information</h2>
          <p className="mt-3 leading-relaxed">
            We use reasonable technical and organisational measures to protect your
            information. No website or service can guarantee perfect security, but we
            work to keep your information safe.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Your choices</h2>
          <div className="mt-3 space-y-2 leading-relaxed">
            <div>• You can update or delete information you’ve sent us by contacting us.</div>
            <div>• You can opt out of non-essential emails at any time.</div>
            <div>• You can control cookies in your browser settings.</div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Children</h2>
          <p className="mt-3 leading-relaxed">
            Our website and services are intended for adults. We don’t knowingly collect
            information from children.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Links to other sites</h2>
          <p className="mt-3 leading-relaxed">
            Our website may link to other websites. Those sites have their own privacy
            policies and practices.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Changes to this policy</h2>
          <p className="mt-3 leading-relaxed">
            We may update this page from time to time. If the changes are significant,
            we’ll highlight them here. Please check back occasionally.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">Contact us</h2>
          <p className="mt-3 leading-relaxed">Questions or requests? We’d love to help.</p>

          <div className="mt-3 space-y-1 text-sm text-slate-700">
            <div>
              <Link
                href="mailto:info@pdenterprise.co.za"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                info@pdenterprise.co.za
              </Link>
            </div>
            <div>
              <Link
                href="tel:+27792892609"
                className="text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
              >
                079 289 2609
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <SiteFooter />
    </>
  );
}
