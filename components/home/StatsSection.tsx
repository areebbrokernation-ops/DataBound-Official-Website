"use client";

import { useMotionValue, useSpring, useInView, motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { STATS } from "@/lib/constants";

function AnimatedStat({
  stat,
  index,
}: {
  stat: (typeof STATS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 30, stiffness: 100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isInView) motionValue.set(stat.value);
  }, [isInView, stat.value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (numberRef.current) {
        numberRef.current.textContent = `${Math.round(latest)}${stat.suffix}`;
      }
    });
    return unsubscribe;
  }, [spring, stat.suffix]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative md:px-12 first:md:pl-0 last:md:pr-0 py-4 group cursor-default"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-xl transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: isHovered ? 1 : 0,
          background:
            "radial-gradient(circle at 30% 50%, rgba(99, 102, 241, 0.06), transparent 70%)",
        }}
      />
      <div className="relative">
        <span
          ref={numberRef}
          className="font-mono text-[clamp(2.8rem,5vw,4rem)] font-bold text-ink tracking-tight leading-none tabular-nums transition-transform duration-300 inline-block group-hover:scale-[1.05]"
        >
          0{stat.suffix}
        </span>
        <div className="text-sm text-ink-muted mt-2 tracking-wide">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="relative">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-ink-faint/50">
          {STATS.map((stat, i) => (
            <AnimatedStat key={i} stat={stat} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <div className="h-px bg-gradient-to-r from-transparent via-ink-faint/50 to-transparent" />
    </section>
  );
}
