import { PRODUCTS } from "@/lib/constants";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "AI-powered products for the insurance industry. Meet ADAM, COMET, RELATE, and more.",
};

export default function ProductsPage() {
  return (
    <main className="pt-24">
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-4">
              Products
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-ink tracking-tight max-w-2xl">
              Tools that work as hard as you do
            </h1>
            <p className="text-ink-muted text-lg mt-4 max-w-xl leading-relaxed">
              Purpose-built AI products for insurance professionals.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {PRODUCTS.map((product) => (
              <ScrollReveal key={product.id}>
                <Link
                  href={product.href}
                  className="group block rounded-xl border border-gray-200 bg-gray-50 p-8 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 h-full"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.logo}
                        alt={product.name}
                        width={32}
                        height={32}
                      />
                      <div>
                        <h2 className="font-display font-bold text-xl text-ink">
                          {product.name}
                        </h2>
                        <p className="text-xs text-ink-muted">
                          {product.tagline}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        product.status === "live"
                          ? "bg-green-500/10 text-green-600"
                          : "bg-gray-100 text-ink-faint"
                      }`}
                    >
                      {product.status === "live" ? "Live" : "Coming Soon"}
                    </span>
                  </div>

                  <p className="text-sm text-ink-muted leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {product.features.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mb-6">
                      {product.features.slice(0, 4).map((f, i) => (
                        <li
                          key={i}
                          className="text-[11px] px-2.5 py-1 rounded-full border border-gray-200 text-ink-muted"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  {product.status === "live" && (
                    <div className="flex items-center gap-1.5 text-sm text-primary group-hover:gap-2.5 transition-all duration-200">
                      Learn more{" "}
                      <ArrowRight size={14} />
                    </div>
                  )}
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
