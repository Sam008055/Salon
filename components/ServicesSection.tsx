"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Crown, Palette, Scissors, Sparkles } from "lucide-react";
import {
  FULL_SERVICE_MENU,
  SERVICE_CARDS,
  type ServiceCardItem,
} from "@/lib/salon-data";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const EASE = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<ServiceCardItem["iconName"], typeof Scissors> = {
  scissors: Scissors,
  palette: Palette,
  sparkles: Sparkles,
  crown: Crown,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1440px] px-6 py-24 md:px-14 md:py-28 lg:px-16"
    >
      {/* Editorial Section Header */}
      <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="max-w-xl"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.26em] text-primary">
            Our Services
          </p>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.16] text-foreground">
            Expert Services,
            <br />
            Hair as Art
          </h2>
          <p className="text-[15px] font-light leading-[1.8] text-muted-foreground">
            Precision cuts, bespoke fades, luminous colour, and restorative
            rituals for women and men — every appointment unhurried and personal.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
        >
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="group inline-flex items-center gap-2 border-b border-primary/50 pb-1.5 text-xs font-medium uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:border-primary hover:text-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>View full menu &amp; tariffs</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader className="mb-8 border-b border-border pb-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-primary">
                  Bandra West Studio Menu
                </p>
                <DialogTitle>Services &amp; Indicative Tariffs</DialogTitle>
                <DialogDescription>
                  All prices are inclusive of consultation, cleansing, and finish.
                  Taxes (GST) applicable as per norms. Exact colour quotes follow
                  an in-studio strand consultation.
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                {FULL_SERVICE_MENU.map((cat) => (
                  <div key={cat.id} className="space-y-4">
                    <div className="border-b border-border pb-2.5">
                      <h3 className="font-serif text-lg text-foreground">
                        {cat.label}
                      </h3>
                      <p className="text-xs font-light text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>
                    <ul className="divide-y divide-border/70">
                      {cat.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-start justify-between gap-4 py-3.5"
                        >
                          <div className="space-y-0.5">
                            <p className="text-sm font-medium text-foreground">
                              {item.name}
                            </p>
                            <p className="text-xs font-light text-muted-foreground">
                              {item.detail} · {item.duration}
                            </p>
                          </div>
                          <span className="shrink-0 font-serif text-sm text-primary-deep">
                            {item.price}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                <p className="text-xs font-light text-muted-foreground">
                  Private bridal &amp; groom suites available Tuesday through Sunday.
                </p>
                <DialogClose asChild>
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-deep"
                  >
                    <span>Reserve a Chair</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>
      </div>

      {/* 4-Column Service Cards — Staggered Slide-In */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_CARDS.map((service, index) => {
          const Icon = ICON_MAP[service.iconName];
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: EASE,
              }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-shadow duration-300 hover:shadow-[0_22px_50px_-24px_rgba(26,22,18,0.22)]"
            >
              {/* Rose gold animated top hairline accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              {/* Editorial Card Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso/5">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
                  className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-sm bg-[#faf6f0]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur-sm">
                  {service.audience}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {service.duration}
                  </span>
                </div>

                <h3 className="mb-2.5 font-serif text-[1.25rem] leading-snug text-foreground">
                  {service.title}
                </h3>

                <p className="mb-6 flex-1 text-[14px] font-light leading-[1.75] text-muted-foreground">
                  {service.description}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-5">
                  <span className="font-serif text-[15px] text-primary-deep">
                    {service.priceFrom}
                  </span>
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-foreground transition-colors duration-200 hover:text-primary"
                  >
                    <span>Book Now</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
