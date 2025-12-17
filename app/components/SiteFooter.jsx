import Link from "next/link";
import { Leaf, Linkedin, Twitter, Facebook } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          {/* Left */}
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600">
                <Leaf className="h-5 w-5 text-white" />
              </span>
              <span className="text-xl font-semibold text-white">PD Hub</span>
            </div>

            <p className="mt-3 text-sm text-slate-300">
              © {new Date().getFullYear()} PD Hub. All rights reserved.
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="text-sm text-slate-300 hover:text-white">
                Privacy Policy
              </Link>
             
            </div>

            <div className="flex items-center gap-3">
              <SocialIcon href="https://linkedin.com" label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://twitter.com" label="Twitter">
                <Twitter className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://facebook.com" label="Facebook">
                <Facebook className="h-5 w-5" />
              </SocialIcon>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-500/60 text-emerald-400 transition
                 hover:bg-emerald-600 hover:text-white"
    >
      {children}
    </a>
  );
}
