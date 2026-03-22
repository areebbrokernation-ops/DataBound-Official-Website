import { SERVICES } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { BrainCircuit, Workflow, Globe, Check } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI chatbots, process automation, and web application development for modern businesses.",
};

const icons = { BrainCircuit, Workflow, Globe };

export default function ServicesPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Services
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight max-w-2xl">
              What we build
            </h1>
            <p className="text-ink-muted text-lg mt-4 max-w-xl leading-relaxed">
              Custom AI solutions engineered for your specific industry,
              workflows, and goals.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Service sections */}
      {SERVICES.map((service, i) => {
        const Icon = icons[service.icon as keyof typeof icons];
        const isReversed = i % 2 !== 0;
        return (
          <section
            key={service.id}
            className="px-6 py-16 border-t border-gray-200"
          >
            <div className="mx-auto max-w-7xl">
              <ScrollReveal>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className={isReversed ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon size={18} className="text-primary" />
                      </div>
                      <span className="text-xs font-mono text-ink-faint">
                        0{i + 1}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-2">
                      {service.title}
                    </h2>
                    <p className="text-sm text-primary/80 mb-4">
                      {service.subtitle}
                    </p>
                    <p className="text-ink-muted leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <Link
                      href="/contact"
                      className="text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                    >
                      Discuss this service →
                    </Link>
                  </div>

                  <div className={isReversed ? "lg:order-1" : ""}>
                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                      <h3 className="text-[11px] font-mono uppercase tracking-[0.15em] text-ink-faint mb-5">
                        Capabilities
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, j) => (
                          <li
                            key={j}
                            className="flex items-center gap-3 text-sm text-ink"
                          >
                            <Check
                              size={14}
                              className="text-primary shrink-0"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="px-6 py-16 border-t border-gray-200">
        <div className="mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-ink tracking-tight mb-4">
              Not sure which service you need?
            </h2>
            <p className="text-ink-muted mb-8">
              Let&apos;s have a conversation. We&apos;ll figure out the right
              approach together.
            </p>
            <Link
              href="/contact"
              className="inline-flex px-6 py-3 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-hover transition-colors"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
