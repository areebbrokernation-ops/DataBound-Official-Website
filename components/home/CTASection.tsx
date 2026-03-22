"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink-faint/50 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="relative rounded-2xl overflow-hidden bg-ink p-12 md:p-16 lg:p-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/50 mb-4">
                Get Started
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white tracking-tight mb-5 max-w-xl">
                Ready to put AI to work?
              </h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-md mb-10">
                Let&apos;s talk about how DataBound can help your business
                work smarter. No pitch decks — just a conversation.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-ink font-medium text-sm transition-all duration-200 hover:bg-white/90"
                >
                  Get in Touch
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white font-medium text-sm transition-all duration-200 hover:border-white/40 hover:bg-white/5"
                >
                  Explore Products
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
