"use client";

import { Shield, Clock, FileText, Users } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const painPoints = [
  {
    icon: Clock,
    problem: "Hours spent on underwriting research",
    solution: "Instant AI-powered answers with source citations",
  },
  {
    icon: FileText,
    problem: "Manual policy comparison at renewal",
    solution: "Automated side-by-side analysis in seconds",
  },
  {
    icon: Shield,
    problem: "Inconsistent carrier knowledge across team",
    solution: "Centralized, always-updated intelligence base",
  },
  {
    icon: Users,
    problem: "New brokers take months to ramp up",
    solution: "AI assistant makes juniors productive from day one",
  },
];

function StrikethroughText({ text, delay }: { text: string; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <span ref={ref} className="relative inline">
      <span className="text-ink-faint">{text}</span>
      <motion.span
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ delay, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="absolute left-0 right-0 top-1/2 h-px bg-ink-faint/60 origin-left"
      />
    </span>
  );
}

function PainPointCard({
  item,
  index,
}: {
  item: (typeof painPoints)[number];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.12,
        duration: 0.6,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="group relative rounded-xl border border-ink-faint/50 bg-surface/50 p-6 transition-all duration-500 hover:border-primary/20 hover:bg-surface/60 overflow-hidden"
    >
      {/* Top gradient border on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink-faint/30 to-transparent transition-opacity duration-500 group-hover:via-primary/30" />

      {/* Background radial on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.06),transparent_70%)]" />

      <div className="relative">
        <div className="w-9 h-9 rounded-lg bg-primary/[0.08] border border-primary/[0.1] flex items-center justify-center mb-4 transition-all duration-500 group-hover:bg-primary/[0.12] group-hover:border-primary/20">
          <Icon size={16} className="text-primary" />
        </div>
        <div className="text-xs mb-2.5">
          <StrikethroughText text={item.problem} delay={0.3 + index * 0.1} />
        </div>
        <p className="text-sm text-ink font-medium leading-relaxed">
          {item.solution}
        </p>
      </div>
    </motion.div>
  );
}

export function IndustryFocus() {
  return (
    <section className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[400px] rounded-full bg-accent/[0.02] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary/60" />
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary/80">
                Industry Focus
              </p>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight mb-5">
              Built for{" "}
              <span className="text-gradient">Insurance</span>.
            </h2>
            <p className="text-ink-muted text-lg leading-relaxed max-w-md">
              We didn&apos;t build generic AI and slap an insurance label on it.
              We started in insurance — understanding the workflows, the pain
              points, the carrier relationships — and built AI that actually
              fits.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {painPoints.map((item, i) => (
              <PainPointCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
