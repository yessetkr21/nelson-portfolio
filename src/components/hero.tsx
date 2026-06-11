"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { profile, stats, meta } from "@/lib/content";
import { Counter } from "./counter";
import { Magnetic } from "./magnetic";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};
const clip = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-24">
      <div aria-hidden className="absolute inset-0 col-grid opacity-60" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex min-h-[calc(100vh-6rem)] max-w-[100rem] flex-col justify-center px-5 py-8 md:px-8"
      >
        <div className="grid items-center gap-8 md:grid-cols-[1.5fr_0.7fr]">
          {/* left */}
          <div>
            <motion.div variants={item} className="label mb-4 text-accent">
              ↳ {profile.role}
            </motion.div>
            <h1 className="display text-[clamp(3rem,13vw,12rem)] uppercase">
              <motion.span variants={item} className="block">
                {meta.first}
              </motion.span>
              <motion.span variants={item} className="block">
                {meta.last}
              </motion.span>
            </h1>

            <motion.p variants={item} className="mt-7 max-w-md text-base leading-relaxed text-ink md:text-lg">
              {profile.tagline}
            </motion.p>

            <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 bg-accent px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-accent-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  View Work
                  <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 border-2 border-ink px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Get in touch
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* portrait — raised, full color */}
          <motion.div variants={clip} className="order-first md:order-none">
            <div className="edge mx-auto w-[clamp(11rem,26vw,20rem)] bg-paper-2 p-2">
              <Image
                src="/profile.jpg"
                alt={profile.name}
                width={420}
                height={520}
                priority
                className="aspect-[5/6] w-full object-cover contrast-[1.03]"
              />
            </div>
          </motion.div>
        </div>

        {/* stats */}
        <motion.div variants={item} className="mt-12 grid max-w-2xl grid-cols-3 border-l-2 border-t-2 border-ink">
          {stats.map((s) => (
            <div key={s.label} className="border-b-2 border-r-2 border-ink p-4">
              <div className="display text-3xl sm:text-4xl">
                <Counter target={s.target} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-[10px] uppercase leading-tight tracking-wider text-ink-soft">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
