"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Layers, RefreshCcw, Zap } from "lucide-react";
import { SERVICES, type Service } from "@/data/portfolioData";
import { navigateToHash } from "@/lib/utils";

const SERVICE_ICONS: Record<Service["id"], typeof Layers> = {
  automation: Zap,
  web: Layers,
  fullstack: RefreshCcw,
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  const reduceMotion = useReducedMotion();
  const [flagship, ...secondary] = SERVICES;
  const FlagshipIcon = SERVICE_ICONS[flagship.id];

  return (
    <section id="services" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
            Built to capture leads and ship faster
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
            Every engagement is scoped to the exact workflow or storefront
            bottleneck holding back your revenue.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="bezel-shell lg:col-span-7"
          >
            <div className="bezel-core relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-accent/[0.09] via-surface to-surface p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <FlagshipIcon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {flagship.tagline}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                  {flagship.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-ink-muted">
                  Ideal for: {flagship.idealFor}
                </p>
                <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {flagship.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-6 sm:grid-cols-2">
                  {flagship.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href="#automations"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToHash("#automations");
                  }}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  See live GHL &amp; n8n workflows
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 gap-5 lg:col-span-5">
            {secondary.map((service, index) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <motion.article
                  key={service.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: (index + 1) * 0.08,
                    ease: EASE,
                  }}
                  className="bezel-shell"
                >
                  <div className="bezel-core flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-surface-2 text-ink">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <span className="text-xs text-ink-muted">
                        {service.tagline}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            strokeWidth={1.75}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
