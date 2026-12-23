import { MARQUEE_TAGS } from "@/lib/salon-data";

export function InfiniteMarquee() {
  const repeated = [...MARQUEE_TAGS, ...MARQUEE_TAGS];

  return (
    <div
      className="marquee-wrapper overflow-hidden border-y border-border bg-card py-5 select-none"
      aria-label="Salon specialties"
    >
      <div className="marquee-track items-center">
        {repeated.map((tag, index) => (
          <div key={`${tag}-${index}`} className="flex items-center whitespace-nowrap">
            <span className="text-[12px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
              {tag}
            </span>
            <span
              aria-hidden="true"
              className="mx-8 inline-block h-1.5 w-1.5 rounded-full bg-primary"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
