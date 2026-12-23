import { Instagram, Mail, Phone } from "lucide-react";
import { BRAND } from "@/lib/salon-data";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#1a1612] pb-12 pt-16 text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-14 lg:px-16">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <a
              href="#top"
              className="inline-block font-serif text-lg tracking-[0.2em] uppercase text-white"
            >
              {BRAND.wordmark}
            </a>
            <p className="max-w-[240px] text-sm font-light leading-[1.8] text-white/55">
              Luxury unisex hair and grooming studio in the heart of Bandra
              West, Mumbai.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#portfolio"
                aria-label="Instagram portfolio"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BRAND.emailHref}
                aria-label="Email Atelier Blanche"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label="Call Atelier Blanche"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-primary">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm font-light text-white/60">
              {[
                "Cut & Styling (Women)",
                "Fades & Beard Sculpt",
                "Colour & Balayage",
                "Hair Spa & Keratin",
                "Bridal & Groom",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Studio */}
          <div>
            <h3 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-primary">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm font-light text-white/60">
              {[
                { label: "Our Story", href: "#about" },
                { label: "Meet the Team", href: "#team" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Gift Cards", href: "#booking" },
                { label: "Careers", href: "#booking" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Visit */}
          <div>
            <h3 className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-primary">
              Visit
            </h3>
            <div className="space-y-3 text-sm font-light leading-[1.75] text-white/60">
              <p>{BRAND.address}</p>
              <p>
                {BRAND.hours[0].days}: {BRAND.hours[0].time}
                <br />
                {BRAND.hours[1].days}: {BRAND.hours[1].time}
              </p>
              <p>
                <a
                  href={BRAND.phoneHref}
                  className="transition-colors hover:text-primary"
                >
                  {BRAND.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs font-light text-white/35 sm:flex-row sm:items-center">
          <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
          <p className="space-x-3">
            <span>Privacy Policy</span>
            <span aria-hidden="true">·</span>
            <span>Terms</span>
            <span aria-hidden="true">·</span>
            <span>Mumbai, India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
