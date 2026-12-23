"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Instagram } from "lucide-react";
import { TEAM_MEMBERS } from "@/lib/salon-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function TeamSection() {
  return (
    <section id="team" className="w-full bg-card py-24 md:py-28">
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-14 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mx-auto mb-16 max-w-xl text-center"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
            The Artists
          </p>
          <h2 className="mb-4 font-serif text-[clamp(2rem,3.4vw,2.8rem)] font-normal text-foreground">
            Meet the Team
          </h2>
          <p className="text-[15px] font-light leading-[1.8] text-muted-foreground">
            Directors trained between Mumbai, London, and Paris — dedicated to
            modern Indian unisex hair and grooming.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: index * 0.12, ease: EASE }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative mb-6 h-52 w-52 overflow-hidden rounded-full bg-background p-1.5 ring-1 ring-border transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="208px"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
              </div>

              <h3 className="mb-1 font-serif text-[1.28rem] text-foreground">
                {member.name}
              </h3>
              <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-primary-deep">
                {member.specialty}
              </p>
              <p className="mb-4 inline-flex items-center gap-1.5 text-xs font-light text-muted-foreground">
                <Instagram className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                <span>{member.handle}</span>
                <span aria-hidden="true">·</span>
                <span>{member.experience}</span>
              </p>
              <p className="max-w-[290px] text-[14px] font-light leading-[1.78] text-muted-foreground">
                {member.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
