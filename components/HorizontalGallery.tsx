import Image from "next/image";
import { BRAND, PORTFOLIO_ITEMS } from "@/lib/salon-data";

export function HorizontalGallery() {
  const items = [...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS];

  return (
    <section
      id="portfolio"
      className="w-full overflow-hidden bg-background py-20 md:py-24"
    >
      <div className="mb-10 px-6 text-center">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
          Portfolio
        </p>
        <h2 className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] font-normal text-foreground">
          Recent Studio Work
        </h2>
      </div>

      <div className="marquee-wrapper w-full overflow-hidden py-2">
        <div className="marquee-track-gallery flex gap-4">
          {items.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className="group relative h-[320px] w-[240px] flex-shrink-0 overflow-hidden rounded-sm bg-card sm:h-[380px] sm:w-[290px]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 240px, 290px"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary">
                  {item.category}
                </p>
                <p className="font-serif text-sm text-white">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <p className="mt-8 px-6 text-center text-sm font-light text-muted-foreground">
        Follow us{" "}
        <span className="font-medium text-foreground">{BRAND.instagram}</span>{" "}
        for daily colour, fades, and bridal inspiration.
      </p>
    </section>
  );
}
