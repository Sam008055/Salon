"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/salon-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function TestimonialsSection() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-24 md:px-14 md:py-28 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.65, ease: EASE }}
        className="mx-auto mb-16 max-w-xl text-center"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
          Client Notes
        </p>
        <h2 className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] font-normal text-foreground">
          What Our Clients Say
        </h2>
      </motion.div>

      {/* Horizontal scroll snap on mobile, crisp 3-col editorial grid on desktop */}
      <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
        {TESTIMONIALS.map((item, index) => (
          <motion.blockquote
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: index * 0.12, ease: EASE }}
            className="flex min-w-[82vw] snap-center flex-col rounded-sm border border-border bg-card p-8 md:min-w-0"
          >
            {/* 5 Rose-Gold Stars */}
            <div className="mb-5 flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="h-3.5 w-3.5 fill-primary text-primary"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <p className="mb-8 flex-1 font-serif text-[1rem] italic leading-[1.8] text-foreground/85">
              &ldquo;{item.quote}&rdquo;
            </p>

            <footer className="mt-auto flex items-center gap-3.5 border-t border-border/80 pt-5">
              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-espresso text-[11px] font-medium tracking-[0.14em] text-[#faf6f0] ring-1 ring-primary/40"
              >
                {item.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="truncate text-xs font-light text-muted-foreground">
                  {item.service} · {item.date}
                </p>
              </div>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
