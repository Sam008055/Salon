"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BOOKING_SERVICES, BRAND } from "@/lib/salon-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  notes: "",
};

export function BookingSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim() && !/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid contact number.";
    }
    if (!form.service) {
      next.service = "Please select a service.";
    }
    if (!form.date) {
      next.date = "Please choose your preferred date.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Simulated async booking confirmation
    window.setTimeout(() => {
      const code = `AB-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmitting(false);
      setSubmittedRef(code);
    }, 650);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section
      id="booking"
      className="w-full bg-[#1a1612] py-24 text-white md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-6 md:px-14 lg:grid-cols-2 lg:gap-20 lg:px-16">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
            Book an Appointment
          </p>
          <h2 className="mb-5 font-serif text-[clamp(2.2rem,4vw,3.2rem)] font-normal leading-[1.14] text-white">
            Ready to Transform?
          </h2>
          <p className="mb-10 max-w-md text-[15px] font-light leading-[1.85] text-white/65">
            Reserve online or call our Bandra West desk directly. Same-week
            chairs and private bridal or groom suite consultations are available
            Tuesday through Sunday.
          </p>

          <ul className="space-y-4 text-sm font-light text-white/75">
            <li className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <a
                href={BRAND.phoneHref}
                className="transition-colors hover:text-primary"
              >
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <a
                href={BRAND.emailHref}
                className="transition-colors hover:text-primary"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="pt-1.5">{BRAND.address}</span>
            </li>
            <li className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-primary">
                <Clock className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="pt-1.5">
                {BRAND.hours[0].days}: {BRAND.hours[0].time}
                <br />
                <span className="text-white/50">
                  {BRAND.hours[1].days}: {BRAND.hours[1].time}
                </span>
              </span>
            </li>
          </ul>
        </motion.div>

        {/* Right Glassmorphic Booking Panel (double-bezel inner refraction) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
          className="rounded-md border border-white/10 bg-white/[0.04] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          <div className="rounded-sm border border-white/10 bg-white/[0.04] p-7 sm:p-9">
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/40">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
                  </span>
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.26em] text-primary">
                    Request Received · {submittedRef}
                  </p>
                  <h3 className="mb-3 font-serif text-2xl text-white">
                    Thank You, {form.fullName.split(" ")[0]}
                  </h3>
                  <p className="mb-8 max-w-sm text-sm font-light leading-relaxed text-white/65">
                    Our concierge will confirm your{" "}
                    <span className="text-white">{form.service}</span> slot on{" "}
                    <span className="text-white">{form.date}</span> via email
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-sm border border-white/25 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-primary hover:text-primary"
                  >
                    Book Another Appointment
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, fullName: e.target.value }))
                        }
                        placeholder="Aarav Sharma"
                        className="h-12 w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 text-sm font-light text-white placeholder:text-white/35 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#e7a992]">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        placeholder="+91 98201 44120"
                        className="h-12 w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 text-sm font-light text-white placeholder:text-white/35 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#e7a992]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="you@example.in"
                      className="h-12 w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 text-sm font-light text-white placeholder:text-white/35 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#e7a992]">{errors.email}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-service"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                      >
                        Service *
                      </label>
                      <Select
                        value={form.service}
                        onValueChange={(value) =>
                          setForm((f) => ({ ...f, service: value }))
                        }
                      >
                        <SelectTrigger id="booking-service">
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {BOOKING_SERVICES.map((svc) => (
                            <SelectItem key={svc} value={svc}>
                              {svc}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p className="text-xs text-[#e7a992]">{errors.service}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-date"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                      >
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, date: e.target.value }))
                        }
                        className="h-12 w-full rounded-sm border border-white/15 bg-white/[0.04] px-4 text-sm font-light text-white transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary [color-scheme:dark]"
                      />
                      {errors.date && (
                        <p className="text-xs text-[#e7a992]">{errors.date}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-notes"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-white/75"
                    >
                      Stylist Preference or Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, notes: e.target.value }))
                      }
                      placeholder="Hair goals, preferred stylist, time window, or wedding date..."
                      className="w-full resize-none rounded-sm border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-light text-white placeholder:text-white/35 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-deep active:scale-[0.99] disabled:opacity-70"
                  >
                    <span>
                      {submitting ? "Sending Request..." : "Request Appointment"}
                    </span>
                    {!submitting && (
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                    )}
                  </button>

                  <p className="text-center text-xs font-light text-white/45">
                    We&apos;ll confirm your appointment within 24 hours.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
