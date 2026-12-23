"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ABOUT_STATS } from "@/lib/salon-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1440px] px-6 py-24 md:px-14 md:py-28 lg:px-16"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Image first on mobile, right column on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="order-1 lg:order-2"
        >
          <div className="rounded-md bg-foreground/[0.03] p-2 ring-1 ring-border shadow-[0_28px_70px_-32px_rgba(26,22,18,0.2)]">
            <div className="relative aspect-[3/4] max-h-[620px] w-full overflow-hidden rounded-sm bg-card">
              <Image
                src="/images/salon-interior.jpg"
                alt="Atelier Blanche minimalist luxury salon interior on Pali Hill Road, Bandra West"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        {/* Copy Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="order-2 lg:order-1"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
            Our Story
          </p>
          <h2 className="mb-7 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.18] text-foreground">
            Where Hair Meets Art
          </h2>

          <div className="space-y-5 text-[15px] font-light leading-[1.88] text-muted-foreground">
            <p>
              Atelier Blanche opened its doors on Pali Hill Road with a simple
              belief: that every guest — women and men alike — deserves a quiet,
              unhurried studio rooted in craft rather than volume. We pair
              Parisian editorial technique with deep fluency in Indian hair
              density, undertones, and coastal humidity.
            </p>
            <p>
              No rushed turnarounds. No double-booked chairs. From a precision
              skin fade and hot-towel beard sculpt to three-hour balayage or a
              botanical scalp reset, every detail is deliberate from consultation
              to finish.
            </p>
          </div>

          <blockquote className="my-9 border-l-[3px] border-primary pl-6 font-serif text-[1.18rem] italic leading-[1.65] text-foreground">
            &ldquo;Hair is the most intimate form of personal expression. We
            treat every cut, tone, and ritual with that quiet respect.&rdquo;
          </blockquote>

          {/* Editorial Stats Row */}
          <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-[clamp(1.65rem,2.6vw,2.15rem)] leading-none text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
