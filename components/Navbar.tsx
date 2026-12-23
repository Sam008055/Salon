"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/salon-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 60);
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isLightHeader = scrolled || mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 h-[72px] w-full transition-[background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isLightHeader
            ? "bg-[#faf6f0]/95 backdrop-blur-md border-b border-border/80 shadow-[0_8px_30px_-18px_rgba(26,22,18,0.18)] text-foreground"
            : "bg-transparent border-b border-white/10 text-white"
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 md:px-14 lg:px-16 relative">
          {/* Desktop Left Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-[11px] font-normal tracking-[0.16em] uppercase transition-colors duration-200",
                    isLightHeader
                      ? isActive
                        ? "text-foreground"
                        : "text-foreground/65 hover:text-foreground"
                      : isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 280, damping: 28 }}
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-primary"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Left spacer for mobile so wordmark stays optically centered */}
          <div className="w-10 lg:hidden" aria-hidden="true" />

          {/* Center Wordmark */}
          <a
            href="#top"
            className={cn(
              "lg:absolute lg:left-1/2 lg:-translate-x-1/2 font-serif text-[15px] sm:text-[17px] tracking-[0.22em] uppercase whitespace-nowrap transition-colors duration-300",
              isLightHeader ? "text-foreground" : "text-white"
            )}
          >
            {BRAND.wordmark}
          </a>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#booking"
              className="group inline-flex items-center gap-2.5 bg-primary px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-deep active:scale-[0.98] rounded-sm"
            >
              <span>Book Now</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
              </span>
            </a>
          </div>

          {/* Mobile Hamburger Morph */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative flex h-10 w-10 items-center justify-center lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span
              className={cn(
                "absolute h-[1.5px] w-6 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                isLightHeader ? "bg-foreground" : "bg-white",
                mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
              )}
            />
            <span
              className={cn(
                "absolute h-[1.5px] w-6 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                isLightHeader ? "bg-foreground" : "bg-white",
                mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
              )}
            />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#faf6f0]/98 backdrop-blur-2xl px-8 pt-28 pb-12 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-serif text-3xl text-foreground border-b border-border/70 pb-4 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 text-primary" strokeWidth={1.5} />
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-xs font-medium tracking-[0.18em] uppercase text-white rounded-sm active:scale-[0.98]"
              >
                <span>Book Your Appointment</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <div className="space-y-1 text-xs font-light text-muted-foreground tracking-wide">
                <p>{BRAND.address}</p>
                <p>{BRAND.phone} · {BRAND.hours[0].days} {BRAND.hours[0].time}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
