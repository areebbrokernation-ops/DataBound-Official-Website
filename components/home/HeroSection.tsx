"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { NetworkBackground } from "@/components/shared/NetworkBackground";
import { AdamMascot } from "@/components/home/AdamMascot";

const headlineWords = ["We", "build", "AI", "that"];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden bg-gradient-to-b from-[#F5F3FF] via-white to-white">
      {/* Brain network background — subtle on light */}
      <NetworkBackground className="absolute inset-0 pointer-events-none opacity-40" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 mx-auto max-w-6xl w-full pt-32">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
            AI for Insurance
          </span>
        </motion.div>

        {/* Headline + ADAM Mascot */}
        <div className="flex items-end justify-between gap-12">
          <div className="flex-1 max-w-4xl">
            <h1 className="font-display font-bold text-[clamp(2.8rem,6.5vw,5.5rem)] leading-[1.05] tracking-tight text-ink">
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + i * 0.06,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="inline-block mr-[0.28em]"
                >
                  {word}
                </motion.span>
              ))}
              <br className="hidden sm:block" />
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + 4 * 0.06,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="inline-block text-gradient-animated mr-[0.28em]"
              >
                actually
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + 5 * 0.06,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="inline-block"
              >
                works.
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="text-ink-muted text-lg leading-relaxed max-w-lg mt-8"
            >
              {COMPANY.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="flex gap-4 mt-10"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm transition-all duration-200 hover:bg-primary-hover"
              >
                Get in Touch
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-ink-faint text-ink font-medium text-sm transition-all duration-200 hover:border-ink-muted hover:bg-surface"
              >
                Our Work
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>

          {/* ADAM Mascot — desktop only */}
          <motion.div
            className="hidden lg:block flex-shrink-0"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <AdamMascot size={220} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
