"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(pct, 5), 95));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging || e.pointerType === "mouse") {
      updatePosition(e.clientX);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(p - 5, 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(p + 5, 95));
    }
  };

  return (
    <section className="w-full bg-card py-24 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-14 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.26em] text-primary">
            Colour Craft
          </p>
          <h2 className="mb-4 font-serif text-[clamp(2.1rem,3.8vw,3.1rem)] italic font-normal leading-[1.15] text-foreground">
            The Transformation
          </h2>
          <p className="text-[15px] font-light leading-[1.8] text-muted-foreground">
            Slide across to compare natural uncoloured Indian brunette hair with
            our signature honey-caramel balayage and shine gloss ritual.
          </p>
        </motion.div>

        {/* Double-Bezel Editorial Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto max-w-4xl rounded-md bg-foreground/[0.04] p-2 ring-1 ring-border shadow-[0_28px_70px_-30px_rgba(26,22,18,0.22)]"
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after balayage hair colour comparison"
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/10] w-full cursor-col-resize select-none overflow-hidden rounded-sm bg-espresso touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {/* BEFORE — Right/Full Base Layer */}
            <Image
              src="/images/before-hair.jpg"
              alt="Before colour treatment — natural unstyled Indian dark brunette hair"
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="pointer-events-none object-cover object-[50%_20%]"
              draggable={false}
            />

            {/* AFTER — Clipped Left Layer using GPU-safe clip-path (zero stretching) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                src="/images/portfolio-gloss.jpg"
                alt="After espresso-caramel gloss and balayage dimension"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-[50%_18%] -scale-x-100"
                draggable={false}
              />
            </div>

            {/* Subtle Drag Divider & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 top-0 w-[1.5px] bg-white/95 shadow-[0_0_12px_rgba(26,22,18,0.4)]"
              style={{ left: `${position}%` }}
            >
              <motion.div
                animate={{ scale: isDragging ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf6f0] text-primary shadow-[0_8px_24px_rgba(26,22,18,0.28)] ring-1 ring-border"
              >
                <ArrowLeftRight className="h-4 w-4" strokeWidth={1.75} />
              </motion.div>
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-sm bg-[#1a1612]/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              After
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-sm bg-[#1a1612]/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              Before
            </span>
          </div>
        </motion.div>

        {/* Caption & CTA */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm font-light text-muted-foreground">
            Studio colour comparison — natural uncoloured base vs. espresso-caramel
            balayage &amp; mirror gloss (3 hrs with Meera Nair).
          </p>
          <a
            href="#booking"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-primary-deep transition-colors hover:text-primary"
          >
            <span>Book a Colour Consultation</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
