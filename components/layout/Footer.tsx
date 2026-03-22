import Link from "next/link";
import { COMPANY, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-ink-faint/50 bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <Link
              href="/"
              className="font-display font-bold text-lg text-ink tracking-tight"
            >
              {COMPANY.name}
            </Link>
            <p className="text-ink-muted text-sm mt-2 max-w-xs leading-relaxed">
              {COMPANY.tagline}
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink-faint mb-4">
                Navigation
              </h4>
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-muted hover:text-ink transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink-faint mb-4">
                Contact
              </h4>
              <ul className="flex flex-col gap-2.5">
                <li className="text-sm text-ink-muted">{COMPANY.email}</li>
                <li className="text-sm text-ink-muted">{COMPANY.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink-faint/50 flex flex-col sm:flex-row justify-between gap-2 text-xs text-ink-faint">
          <span>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights
            reserved.
          </span>
          <span>AI solutions for modern business</span>
        </div>
      </div>
    </footer>
  );
}
