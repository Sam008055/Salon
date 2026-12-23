"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] w-full items-end overflow-hidden bg-[#1a1612]"
    >
      {/* Full-bleed editorial photograph */}
      <Image
        src="/images/hero-editorial.jpg"
        alt="Atelier Blanche Mumbai editorial hair styling"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_25%] md:object-center scale-[1.01]"
      />

      {/* Left-side espresso gradient for editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, rgba(26,22,18,0.92) 0%, rgba(26,22,18,0.74) 42%, rgba(26,22,18,0.18) 78%, rgba(26,22,18,0.08) 100%)",
        }}
      />
      {/* Mobile stronger full gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(26,22,18,0.94) 0%, rgba(26,22,18,0.68) 52%, rgba(26,22,18,0.34) 100%)",
        }}
      />
      {/* Subtle bottom vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(26,22,18,0.5) 0%, transparent 32%)",
        }}
      />

      {/* Editorial Copy Block */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 md:px-14 md:pb-20 lg:px-16 lg:pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
            className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-white/65"
          >
            Unisex Hair &amp; Grooming Studio · Bandra West, Mumbai
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: EASE }}
            className="mb-6 font-serif text-[clamp(2.55rem,5.4vw,4.75rem)] font-bold leading-[1.07] tracking-[-0.015em] text-white"
          >
            Your Most Confident
            <br />
            Version Starts Here.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EASE }}
            className="mb-10 max-w-lg text-[15px] font-light leading-[1.85] tracking-[0.02em] text-white/75 sm:text-base"
          >
            Expert colour, precision cuts, and unhurried grooming tailored for
            women and men — crafted for Indian hair, climate, and style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.68, ease: EASE }}
            className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#booking"
              className="group inline-flex items-center justify-center gap-3 rounded-sm bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-deep active:scale-[0.98]"
            >
              <span>Book Your Appointment</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </a>

            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-sm border border-white/40 bg-white/[0.04] px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] text-white backdrop-blur-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:bg-white/12 active:scale-[0.98]"
            >
              View Our Work
            </a>
          </motion.div>
        </div>

        {/* Subtle bottom-right scroll indicator */}
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
          className="absolute bottom-20 right-16 hidden items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.26em] text-white/55 transition-colors hover:text-white lg:flex"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
