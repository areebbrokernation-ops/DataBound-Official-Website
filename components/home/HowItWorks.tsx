"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { MessageSquare, Cpu, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Tell us your challenge",
    description:
      "Share the problems slowing your team down. We listen, understand your industry, and identify where AI fits.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "We build your AI solution",
    description:
      "Custom-engineered systems trained on your data, built for your workflows. Not a template — a tool made for you.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Watch it transform your work",
    description:
      "Deploy, measure, iterate. Real results from day one that compound over time as the system learns.",
    icon: TrendingUp,
  },
];

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative group"
    >
      <div className="relative rounded-2xl border border-ink-faint/50 bg-surface/50 p-7 transition-all duration-500 hover:border-primary/20 hover:bg-surface/60 hover:shadow-[0_0_40px_rgba(99,102,241,0.06)]">
        {/* Top edge highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink-faint/20 to-transparent" />

        {/* Step number + icon */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-14 h-14 rounded-xl bg-primary/[0.08] border border-primary/[0.12] flex items-center justify-center transition-all duration-500 group-hover:bg-primary/[0.12] group-hover:border-primary/20">
              <Icon size={22} className="text-primary" />
            </div>
            {/* Orbit ring */}
            <div className="absolute -inset-2 rounded-xl border border-dashed border-primary/[0.08] animate-[spin_20s_linear_infinite] pointer-events-none" />
            {/* Orbit dot */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/40 animate-[spin_20s_linear_infinite] pointer-events-none" />
          </div>
          <span className="font-mono text-2xl font-bold text-ink/[0.08] group-hover:text-primary/20 transition-colors duration-500">
            {step.number}
          </span>
        </div>

        <h3 className="font-display font-semibold text-lg text-ink mb-2.5">
          {step.title}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 40%"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative py-32 px-6">
      {/* Section separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink-faint/30 to-transparent" />

      {/* Background accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/[0.02] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/60" />
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary/80">
              Process
            </p>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
            Three steps to
            <br />
            <span className="text-gradient">smarter work</span>
          </h2>
        </ScrollReveal>

        {/* Animated connecting line (desktop) */}
        <div className="hidden md:block relative mt-16 mb-4">
          <div className="absolute top-0 left-[10%] right-[10%] h-px bg-surface/70" />
          <motion.div
            className="absolute top-0 left-[10%] h-px bg-gradient-to-r from-primary/60 via-primary/40 to-primary/60"
            style={{ width: lineWidth }}
          />
          {/* Line glow */}
          <motion.div
            className="absolute top-[-1px] left-[10%] h-[3px] blur-[2px] bg-gradient-to-r from-primary/40 via-primary/20 to-primary/40"
            style={{ width: lineWidth }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
