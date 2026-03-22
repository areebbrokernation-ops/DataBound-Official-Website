"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export function AdamShowcase() {
  return (
    <section className="relative py-32 px-6">
      {/* Section separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink-faint/30 to-transparent" />


      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Copy */}
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary/60" />
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary/80">
                Flagship Product
              </p>
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight mb-5">
              Meet <span className="text-gradient">ADAM</span>
            </h2>
            <p className="text-ink-muted text-lg leading-relaxed mb-8">
              Think ChatGPT, but for insurance. ADAM answers underwriting
              questions instantly, with citations from your carrier manuals and
              guidelines. Your brokers get answers in seconds instead of hours.
            </p>
            <ul className="flex flex-col gap-4 mb-10">
              {[
                "Instant underwriting answers",
                "Carrier-specific knowledge base",
                "Source citations on every response",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-sm text-ink-muted"
                >
                  <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
            <Link
              href="/products/adam"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors duration-300"
            >
              <span className="relative">
                Learn more about ADAM
                <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </span>
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
          </ScrollReveal>

          {/* Chat mockup */}
          <ScrollReveal>
            <div className="relative">
              {/* Mockup card */}
              <div className="relative rounded-2xl border border-ink-faint/50 bg-bg-elevated overflow-hidden">

                {/* Header */}
                <div className="relative px-5 py-3.5 border-b border-ink-faint/50 flex items-center gap-3 z-10">
                  <Image
                    src="/adam-logo.svg"
                    alt="ADAM"
                    width={24}
                    height={24}
                  />
                  <span className="text-sm font-display font-medium text-ink">
                    ADAM
                  </span>
                  <span className="ml-auto flex items-center gap-2 text-[11px] text-green-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    Online
                  </span>
                </div>

                {/* Messages */}
                <div className="relative p-5 space-y-4 min-h-[300px] z-10">
                  {/* User message */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="flex justify-end"
                  >
                    <div className="bg-primary/15 border border-primary/10 rounded-2xl rounded-tr-md px-4 py-3 max-w-[80%]">
                      <p className="text-sm text-ink">
                        Who takes on private lenders?
                      </p>
                    </div>
                  </motion.div>

                  {/* ADAM response */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="flex justify-start"
                  >
                    <div className="bg-surface border border-ink-faint/40 rounded-2xl rounded-tl-md px-4 py-3.5 max-w-[88%]">
                      <p className="text-sm text-ink-muted leading-relaxed">
                        Here&apos;s what each carrier says about private lenders:
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        <li className="text-sm text-ink-muted">
                          <strong className="text-ink font-medium">
                            Intact
                          </strong>{" "}
                          — A private/non-standard mortgage is not within binding
                          and requires referral to Intact before binding.
                        </li>
                        <li className="text-sm text-ink-muted">
                          <strong className="text-ink font-medium">
                            MAX
                          </strong>{" "}
                          — Private lenders are permitted (no limit on number of
                          mortgagees) but the quote must be done/re-quoted in the
                          Max portal with the Private Lender indicator.
                        </li>
                        <li className="text-sm text-ink-muted">
                          <strong className="text-ink font-medium">
                            CAA
                          </strong>{" "}
                          — Requires More Information.
                        </li>
                      </ul>
                      <div className="mt-3 flex gap-2">
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono border border-primary/10">
                          3 sources cited
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Typing indicator */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="flex justify-start"
                  >
                    <div className="bg-surface border border-ink-faint/40 rounded-2xl px-4 py-3.5">
                      <div className="flex gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 animate-[pulse-dot_1.4s_ease-in-out_infinite]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 animate-[pulse-dot_1.4s_ease-in-out_0.2s_infinite]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 animate-[pulse-dot_1.4s_ease-in-out_0.4s_infinite]" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
