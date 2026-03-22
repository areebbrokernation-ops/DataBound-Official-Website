"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, BrainCircuit, Workflow, Globe } from "lucide-react";
import { NAV_LINKS, SERVICES, PRODUCTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const serviceIcons = { BrainCircuit, Workflow, Globe } as const;

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
  icon?: keyof typeof serviceIcons;
  status?: string;
}

const DROPDOWNS: Record<string, { items: DropdownItem[]; viewAllHref: string; viewAllLabel: string }> = {
  Services: {
    viewAllHref: "/services",
    viewAllLabel: "View all services",
    items: SERVICES.map((s) => ({
      label: s.title,
      href: "/services",
      description: s.subtitle,
      icon: s.icon as keyof typeof serviceIcons,
    })),
  },
  Products: {
    viewAllHref: "/products",
    viewAllLabel: "View all products",
    items: PRODUCTS.filter((p) => p.status === "live").map((p) => ({
      label: p.name,
      href: p.href,
      description: p.tagline,
      status: p.status,
    })),
  },
};

function NavDropdown({
  label,
  href,
  isActive,
  dropdown,
}: {
  label: string;
  href: string;
  isActive: boolean;
  dropdown: (typeof DROPDOWNS)[string];
}) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        href={href}
        className={cn(
          "relative text-sm py-1 transition-colors duration-200 flex items-center gap-1",
          isActive ? "text-ink" : "text-ink-muted hover:text-ink"
        )}
      >
        {label}
        <ChevronDown
          size={12}
          className={cn(
            "transition-transform duration-200",
            open ? "rotate-180" : ""
          )}
        />
        <span
          className={cn(
            "absolute bottom-0 left-0 h-px bg-primary transition-all duration-300",
            isActive ? "w-full" : "w-0"
          )}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
          >
            <div className="w-72 bg-gradient-to-b from-[#F5F3FF] to-white rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.06),0_12px_40px_rgba(0,0,0,0.04)] p-2">
              {dropdown.items.map((item) => {
                const Icon = item.icon ? serviceIcons[item.icon] : null;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 px-3 py-2.5 rounded-md hover:bg-gray-50 transition-colors duration-150 group"
                  >
                    {Icon && (
                      <div className="w-8 h-8 rounded-md bg-primary/[0.07] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/[0.12] transition-colors duration-150">
                        <Icon size={14} className="text-primary" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink group-hover:text-primary transition-colors duration-150">
                        {item.label}
                      </p>
                      {item.description && (
                        <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
              <Link
                href={dropdown.viewAllHref}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-3 py-2 mt-0.5 rounded-md text-xs font-medium text-ink-muted hover:text-primary transition-colors duration-150"
              >
                {dropdown.viewAllLabel}
                <span className="text-ink-faint">→</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-white/80 backdrop-blur-2xl" : "bg-transparent"
      )}
    >
      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="h-px bg-gray-200" />
      </div>

      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-bold text-xl text-ink tracking-tight transition-opacity duration-300 hover:opacity-80"
        >
          DataBound
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            const dropdown = DROPDOWNS[link.label];

            if (dropdown) {
              return (
                <NavDropdown
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  isActive={isActive}
                  dropdown={dropdown}
                />
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm py-1 transition-colors duration-200",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px bg-primary transition-all duration-300",
                    isActive ? "w-full" : "w-0"
                  )}
                />
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="text-sm font-medium px-5 py-2.5 rounded-lg bg-primary text-white transition-all duration-200 hover:bg-primary-hover"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-ink p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                <X size={20} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.15 }}
              >
                <Menu size={20} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-16 bg-black/20 backdrop-blur-sm md:hidden z-40"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-200 z-50 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  const dropdown = DROPDOWNS[link.label];

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      {dropdown ? (
                        <div>
                          <div className="flex items-center">
                            <Link
                              href={link.href}
                              className={cn(
                                "flex-1 text-base py-3 px-4 rounded-lg transition-all duration-200",
                                isActive
                                  ? "text-ink font-medium"
                                  : "text-ink-muted hover:text-ink"
                              )}
                            >
                              {link.label}
                            </Link>
                            <button
                              onClick={() =>
                                setMobileExpanded(
                                  mobileExpanded === link.label ? null : link.label
                                )
                              }
                              className="p-3 text-ink-muted hover:text-ink transition-colors"
                              aria-label={`Expand ${link.label}`}
                            >
                              <ChevronDown
                                size={16}
                                className={cn(
                                  "transition-transform duration-200",
                                  mobileExpanded === link.label ? "rotate-180" : ""
                                )}
                              />
                            </button>
                          </div>
                          <AnimatePresence>
                            {mobileExpanded === link.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-6 pb-2 flex flex-col gap-1">
                                  {dropdown.items.map((item) => (
                                    <Link
                                      key={item.label}
                                      href={item.href}
                                      className="py-2 px-4 text-sm text-ink-muted hover:text-ink rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                      <span className="font-medium text-ink">{item.label}</span>
                                      {item.description && (
                                        <span className="text-ink-muted ml-2 text-xs">
                                          — {item.description}
                                        </span>
                                      )}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          className={cn(
                            "block text-base py-3 px-4 rounded-lg transition-all duration-200",
                            isActive
                              ? "text-ink font-medium bg-gray-50"
                              : "text-ink-muted hover:text-ink hover:bg-gray-50"
                          )}
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: NAV_LINKS.length * 0.05,
                    duration: 0.3,
                  }}
                  className="mt-4"
                >
                  <Link
                    href="/contact"
                    className="block text-sm font-medium px-4 py-3.5 rounded-lg bg-primary text-white text-center transition-all duration-200 hover:bg-primary-hover"
                  >
                    Get in Touch
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
