import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "DataBound builds AI-powered solutions for the insurance industry. Learn about our mission and approach.",
};

const values = [
  {
    title: "Build what works",
    description:
      "We don't chase trends. We build AI that solves real problems, tested with real users, in real workflows.",
  },
  {
    title: "Industry-first",
    description:
      "Generic tools make generic results. We go deep in insurance so our AI speaks your language.",
  },
  {
    title: "Ship, then iterate",
    description:
      "Perfect is the enemy of useful. We deliver working solutions fast and improve them based on real data.",
  },
  {
    title: "Transparent by default",
    description:
      "No black boxes. Our AI cites its sources, and we show you exactly how your systems work.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              About
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight max-w-3xl">
              We make AI that businesses actually use
            </h1>
            <p className="text-ink-muted text-lg mt-6 max-w-2xl leading-relaxed">
              DataBound was founded on a simple observation: most &ldquo;AI
              solutions&rdquo; don&apos;t solve anything. They&apos;re demos
              dressed up as products. We set out to build the opposite — AI that
              works on day one, improves over time, and earns its place in your
              team&apos;s daily workflow.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Our Approach
            </p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-12">
              How we think about building
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value, i) => (
              <ScrollReveal key={i}>
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono text-ink-faint">
                      0{i + 1}
                    </span>
                    <h3 className="font-display font-semibold text-ink">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Team
            </p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-12">
              The people behind DataBound
            </h2>
          </ScrollReveal>

          <ScrollReveal>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 max-w-lg">
              <div className="flex items-center gap-5 mb-5">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-white text-xl">
                    A
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-ink">
                    Areeb
                  </h3>
                  <p className="text-sm text-primary">
                    Founder & Lead Engineer
                  </p>
                </div>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed mb-4">
                I started DataBound because I kept seeing the same thing —
                insurance brokerages buried in manual work that software should
                have solved years ago. The tools existed, but none of them were
                built by people who actually understood the industry.
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">
                So I built ADAM, then COMET, then RELATE — each one solving a
                real problem I saw firsthand. Every product ships fast, works on
                day one, and gets better from real usage. No pitch decks, no
                vaporware — just software that earns its place.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stack */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Stack
            </p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-8">
              Built on modern foundations
            </h2>
            <div className="flex flex-wrap gap-3">
              {[
                "Next.js",
                "TypeScript",
                "React",
                "OpenAI",
                
                "PostgreSQL",
                "Vercel",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-sm px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-4">
              Want to work with us?
            </h2>
            <p className="text-ink-muted mb-8 max-w-md leading-relaxed">
              We&apos;re always looking for interesting problems to solve. If AI
              can help your business, we want to hear about it.
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors"
            >
              Get in Touch
              <ArrowRight
                size={14}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
