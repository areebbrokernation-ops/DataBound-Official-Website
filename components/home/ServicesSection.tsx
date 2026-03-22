"use client";

import { BrainCircuit, Workflow, Globe } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";

const iconMap = {
  BrainCircuit,
  Workflow,
  Globe,
} as const;

export function ServicesSection() {
  return (
    <section className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary/[0.02] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary/60" />
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary/80">
              What we do
            </p>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight">
            Three ways we put
            <br />
            <span className="text-gradient">AI to work</span>
          </h2>
        </ScrollReveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16"
        >
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <SpotlightCard className="h-full p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="relative">
                      <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/10">
                        <Icon size={20} className="text-primary" />
                      </div>
                      {/* Subtle pulse ring */}
                      <div className="absolute inset-[-2px] rounded-lg border border-primary/10 animate-[glow-breathe_3s_ease-in-out_infinite] pointer-events-none" />
                    </div>
                    <span className="text-xs font-mono text-ink-faint">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-ink mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-xs text-primary/70 mb-4 font-medium">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {service.features.map((f, j) => (
                      <li
                        key={j}
                        className="text-xs text-ink-muted flex items-center gap-2.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary/50 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
