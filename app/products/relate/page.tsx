import { PRODUCTS } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  GitCompareArrows,
  AlertTriangle,
  FileOutput,
  Search,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RELATE — Renewal Policy Comparison",
  description:
    "RELATE compares current and renewal policies side-by-side, highlighting every change, coverage gap, and improvement automatically.",
};

const RELATE_FEATURES = [
  {
    title: "Side-by-Side Comparison",
    description:
      "Upload current and renewal policies and see every difference laid out clearly. No more reading two documents back and forth.",
    icon: GitCompareArrows,
  },
  {
    title: "Automatic Change Detection",
    description:
      "RELATE catches what humans miss — subtle wording changes, limit adjustments, new exclusions, and modified conditions.",
    icon: Search,
  },
  {
    title: "Coverage Gap Analysis",
    description:
      "Instantly identify where coverage has been reduced, removed, or left exposed. Protect your clients before it's too late.",
    icon: AlertTriangle,
  },
  {
    title: "Exportable Reports",
    description:
      "Generate clean, client-ready comparison reports that clearly explain what changed and what it means for their coverage.",
    icon: FileOutput,
  },
];

export default function RelatePage() {
  const relate = PRODUCTS.find((p) => p.id === "relate")!;

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-8">
              <Image src={relate.logo} alt="RELATE" width={48} height={48} />
              <div>
                <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
                  RELATE
                </h1>
                <p className="text-sm text-primary">{relate.tagline}</p>
              </div>
            </div>
            <p className="text-ink-muted text-xl leading-relaxed max-w-2xl">
              {relate.description}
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
              Renewals hide critical changes in fine print
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Every renewal season, brokers manually compare dozens of policies
              line by line. Important coverage changes get buried in legal
              language, and missed differences can mean uninsured losses for your
              clients.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              The Solution
            </p>
            <h2 className="font-display font-bold text-2xl text-ink tracking-tight mb-4">
              RELATE reads every word so you don&apos;t have to
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Upload both policy documents and RELATE does the rest. Every
              change, addition, and removal is flagged and explained in plain
              language. Your team reviews a clear summary instead of reading
              hundreds of pages.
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
              Renewals, simplified
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {RELATE_FEATURES.map((feature) => {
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
                  Never miss a policy change again
                </h2>
                <p className="text-ink-muted max-w-md mb-8 leading-relaxed">
                  See how RELATE can protect your clients and save your team
                  hours every renewal cycle.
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
