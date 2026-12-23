"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // One-time subtle nudge on scroll-in so interactivity is unmistakable
  useEffect(() => {
    if (!isInView || hasInteracted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = [
      { t: 400, p: 42 },
      { t: 900, p: 58 },
      { t: 1450, p: 50 },
    ];
    const timers = frames.map(({ t, p }) =>
      window.setTimeout(() => {
        setPosition(p);
      }, t)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [isInView, hasInteracted]);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(pct, 4), 96));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setHasInteracted(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    setHasInteracted(true);
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(p - 5, 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(p + 5, 96));
    }
  };

  const smoothTransition =
    !isDragging && !hasInteracted
      ? "clip-path 550ms cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";
  const lineTransition =
    !isDragging && !hasInteracted
      ? "left 550ms cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";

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
            Drag the slider left to reveal how our honey-caramel balayage,
            gloss, and wave finish elevates natural dark Indian hair.
          </p>
        </motion.div>

        {/* Double-Bezel Editorial Frame — exact 16:9 matching 1344x756 pair */}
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
            aria-label="Before and after balayage hair transformation slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/9] w-full cursor-col-resize select-none overflow-hidden rounded-sm bg-espresso touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {/* AFTER — Base Full Layer (revealed on right as divider moves left) */}
            <Image
              src="/images/after-hair.jpg"
              alt="After Atelier Blanche honey-caramel balayage and glossy editorial waves"
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="pointer-events-none object-cover object-center"
              draggable={false}
            />

            {/* BEFORE — Clipped Left Layer (exact same 1344x756 pose, GPU-safe clip-path) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
                transition: smoothTransition,
              }}
            >
              <Image
                src="/images/before-hair.jpg"
                alt="Before treatment — natural unstyled flat dark hair"
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-center"
                draggable={false}
              />
            </div>

            {/* Razor-sharp Divider & Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 top-0 w-[2px] -translate-x-1/2 bg-white/95 shadow-[0_0_16px_rgba(26,22,18,0.45)]"
              style={{
                left: `${position}%`,
                transition: lineTransition,
              }}
            >
              <motion.div
                animate={{ scale: isDragging ? 1.12 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf6f0] text-primary shadow-[0_10px_28px_rgba(26,22,18,0.3)] ring-2 ring-primary/40"
              >
                <ArrowLeftRight className="h-4 w-4" strokeWidth={1.75} />
              </motion.div>
            </div>

            {/* Labels — Before left, After right */}
            <span
              className="pointer-events-none absolute left-4 top-4 rounded-sm bg-[#1a1612]/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-opacity duration-200"
              style={{ opacity: position > 14 ? 1 : 0 }}
            >
              Before
            </span>
            <span
              className="pointer-events-none absolute right-4 top-4 rounded-sm bg-[#1a1612]/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-opacity duration-200"
              style={{ opacity: position < 86 ? 1 : 0 }}
            >
              After
            </span>

            {/* Subtle bottom drag hint before first interaction */}
            {!hasInteracted && (
              <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#1a1612]/60 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                Drag to compare
              </span>
            )}
          </div>
        </motion.div>

        {/* Caption & CTA */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
          <p className="max-w-xl text-sm font-light text-muted-foreground">
            Same client, same light — natural unstyled hair transformed with
            hand-painted honey-caramel balayage, bond-repair gloss &amp; soft
            editorial waves (3 hrs with Meera Nair).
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
