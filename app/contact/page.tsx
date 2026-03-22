import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { COMPANY } from "@/lib/constants";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with DataBound. Let's talk about how AI can work for your business.",
};

export default function ContactPage() {
  return (
    <main className="pt-24">
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Contact
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight max-w-2xl">
              Let&apos;s talk
            </h1>
            <p className="text-ink-muted text-lg mt-4 max-w-xl leading-relaxed">
              Have a problem AI could solve? Or just curious about what we do?
              Reach out — no pitch decks, just a conversation.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16">
            <ScrollReveal>
              <a
                href={`mailto:${COMPANY.email}`}
                className="group block rounded-xl border border-gray-200 bg-gray-50 p-8 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 h-full"
              >
                <div className="flex items-start justify-between">
                  <Mail size={24} className="text-primary" />
                  <ArrowUpRight
                    size={16}
                    className="text-ink-faint group-hover:text-ink transition-colors"
                  />
                </div>
                <h2 className="font-display font-semibold text-lg text-ink mt-6 mb-2">
                  Email us
                </h2>
                <p className="text-ink-muted text-sm mb-4 leading-relaxed">
                  For project inquiries, demos, or general questions.
                </p>
                <span className="text-sm text-primary font-mono">
                  {COMPANY.email}
                </span>
              </a>
            </ScrollReveal>

            <ScrollReveal>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 h-full">
                <MapPin size={24} className="text-primary" />
                <h2 className="font-display font-semibold text-lg text-ink mt-6 mb-2">
                  Based in
                </h2>
                <p className="text-ink-muted text-sm mb-4 leading-relaxed">
                  We work remotely with clients across North America.
                </p>
                <span className="text-sm text-ink font-mono">
                  {COMPANY.location}
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* CTA card */}
          <ScrollReveal>
            <div className="mt-16 rounded-2xl border border-gray-200 bg-surface p-12 md:p-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-accent/[0.04] pointer-events-none" />
              <div className="absolute inset-0 bg-grid-dots opacity-20 pointer-events-none" />
              <div className="relative text-center">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-4">
                  Ready to see what AI can do for you?
                </h2>
                <p className="text-ink-muted mb-8 max-w-md mx-auto leading-relaxed">
                  Drop us a line and we&apos;ll set up a time to chat about your
                  specific needs.
                </p>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors"
                >
                  Send us an Email
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
