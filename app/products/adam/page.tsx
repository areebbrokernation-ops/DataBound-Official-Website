import { ADAM_FEATURES, PRODUCTS } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  BookOpen,
  FileCheck,
  FileSearch,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ADAM — AI Underwriting Assistant",
  description:
    "ADAM is an AI-powered underwriting assistant that answers broker questions instantly with cited sources from carrier manuals.",
};

const iconMap = { Zap, BookOpen, FileCheck, FileSearch, BarChart3, RefreshCw };

export default function AdamPage() {
  const adam = PRODUCTS.find((p) => p.id === "adam")!;

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="flex items-center gap-4 mb-8">
              <Image src={adam.logo} alt="ADAM" width={48} height={48} />
              <div>
                <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
                  ADAM
                </h1>
                <p className="text-sm text-primary">{adam.tagline}</p>
              </div>
            </div>
            <p className="text-ink-muted text-xl leading-relaxed max-w-2xl">
              {adam.description}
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
              Insurance brokers waste hours searching for answers
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Your team spends valuable time digging through carrier manuals,
              calling underwriters, and cross-referencing guidelines. Every
              minute spent researching is a minute not spent selling or serving
              clients.
            </p>
          </ScrollReveal>
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              The Solution
            </p>
            <h2 className="font-display font-bold text-2xl text-ink tracking-tight mb-4">
              ADAM answers in seconds, with citations
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Ask ADAM any underwriting question and get an instant, accurate
              response — complete with citations from the exact carrier documents
              it referenced. Your brokers become underwriting experts overnight.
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
              Everything your team needs
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {ADAM_FEATURES.map((feature) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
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
                  See ADAM in action
                </h2>
                <p className="text-ink-muted max-w-md mb-8 leading-relaxed">
                  Book a demo and we&apos;ll show you how ADAM can transform
                  your brokerage&apos;s underwriting workflow.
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
