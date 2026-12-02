"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROOF_STATS } from "@/data/portfolioData";

export default function StatsBar() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-label="Track record" className="border-y border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.dl
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 divide-y divide-white/[0.06] sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {PROOF_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-start justify-center gap-1 py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <dt className="order-2 text-xs text-ink-muted">{stat.label}</dt>
              <dd className="tabular-nums order-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
