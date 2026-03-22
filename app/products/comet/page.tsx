import { PRODUCTS } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Target,
  FileText,
  BarChart3,
  Workflow,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "COMET — Commercial Placement Intelligence",
  description:
    "COMET streamlines commercial insurance placement with AI-powered carrier matching, submission tracking, and quote comparison.",
};

const COMET_FEATURES = [
  {
    title: "Carrier Matching",
    description:
      "Instantly find the best carriers for any commercial risk based on appetite, pricing history, and capacity.",
    icon: Target,
  },
  {
    title: "Submission Tracking",
    description:
      "Track every submission from creation to bind. Know exactly where each quote stands across all carriers.",
    icon: FileText,
  },
  {
    title: "Quote Comparison",
    description:
      "Side-by-side quote analysis that highlights coverage differences, pricing, and terms across competing carriers.",
    icon: BarChart3,
  },
  {
    title: "Broker Workflow Integration",
    description:
      "Plugs into your existing workflows and management systems. No rip-and-replace — just a smarter layer on top.",
    icon: Workflow,
  },
];

export default function CometPage() {
  const comet = PRODUCTS.find((p) => p.id === "comet")!;

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-8">
              <Image src={comet.logo} alt="COMET" width={48} height={48} />
              <div>
                <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
                  COMET
                </h1>
                <p className="text-sm text-primary">{comet.tagline}</p>
              </div>
            </div>
            <p className="text-ink-muted text-xl leading-relaxed max-w-2xl">
              {comet.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint mb-4">
              The Problem
            </p>
            <h2 className="font-display font-bold text-2xl text-ink tracking-tight mb-4">
              Commercial placement is slow and fragmented
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Brokers juggle dozens of carrier relationships, manually track
              submissions across spreadsheets, and spend hours comparing quotes
              that arrive in different formats. Critical details slip through the
              cracks.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              The Solution
            </p>
            <h2 className="font-display font-bold text-2xl text-ink tracking-tight mb-4">
              COMET brings order to the chaos
            </h2>
            <p className="text-ink-muted leading-relaxed">
              One intelligent hub for your entire commercial placement workflow.
              COMET matches risks to the right carriers, tracks every submission
              in real time, and gives you clear side-by-side quote comparisons —
              so you can place business faster with better outcomes.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Features
            </p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight">
              Built for commercial brokers
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {COMET_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={feature.title}>
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 h-full">
                    <Icon size={20} className="text-primary mb-4" />
                    <h3 className="font-display font-semibold text-ink mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-surface p-12 md:p-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-accent/[0.04] pointer-events-none" />
              <div className="relative">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-4">
                  Streamline your placements
                </h2>
                <p className="text-ink-muted max-w-md mb-8 leading-relaxed">
                  See how COMET can cut your placement time in half and help you
                  win more business.
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors"
                >
                  Request a Demo
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
