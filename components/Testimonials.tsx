"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TESTIMONIALS } from "@/data/portfolioData";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
            What clients say after launch
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-secondary">
            Feedback from agency operators, sales leads, and founders across
            automation and web engagements.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: (index % 2) * 0.08,
                ease: EASE,
              }}
              className="bezel-shell flex h-full flex-col"
            >
              <div className="bezel-core flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="text-xs font-medium text-accent">
                    {item.niche}
                  </span>
                  <blockquote className="mt-4 text-base leading-relaxed text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface-2 font-mono text-xs font-medium text-ink">
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
