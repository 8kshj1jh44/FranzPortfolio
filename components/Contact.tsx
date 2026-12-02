"use client";

import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { submitContactForm, type ContactFormState } from "@/actions/contact";
import {
  BOOKING_URL,
  CTA_BANNER,
  PRIMARY_CTA_LABEL,
  PROJECT_TYPES,
  SOCIAL_LINKS,
} from "@/data/portfolioData";
import { cn } from "@/lib/utils";

const INITIAL_STATE: ContactFormState = { success: false, message: "" };

interface Toast {
  id: number;
  success: boolean;
  message: string;
}

export default function Contact() {
  const [state, formAction, pending] = useFormState(
    submitContactForm,
    INITIAL_STATE
  );
  const [toast, setToast] = useState<Toast | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!state.message) return;
    const id = Date.now();
    setToast({ id, success: state.success, message: state.message });
    const timeout = setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4500);
    return () => clearTimeout(timeout);
  }, [state.message, state.success]);

  const inputClass =
    "w-full rounded-xl border border-white/[0.12] bg-surface-2 px-3.5 py-3 text-sm text-ink placeholder:text-ink-secondary/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              {CTA_BANNER.heading}
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-secondary">
              {CTA_BANNER.body}
            </p>

            <div className="mt-8">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary group"
              >
                <span>{PRIMARY_CTA_LABEL}</span>
                <span className="cta-primary-icon" aria-hidden="true">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {CTA_BANNER.guarantees.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs text-ink-secondary"
                >
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-accent"
                    strokeWidth={1.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-3 border-t border-white/[0.06] pt-8">
              <a
                href={SOCIAL_LINKS.email}
                className="flex items-center gap-3 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-accent">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <span>franzlyster@gmail.com</span>
              </a>

              <a
                href={SOCIAL_LINKS.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface font-mono text-xs font-semibold text-accent">
                  Up
                </span>
                <span className="underline decoration-white/20 underline-offset-4 transition-colors group-hover:decoration-accent">
                  Hire directly on Upwork
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>

              <a
                href={SOCIAL_LINKS.onlinejobs}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface font-mono text-[11px] font-semibold text-accent">
                  OLJ
                </span>
                <span className="underline decoration-white/20 underline-offset-4 transition-colors group-hover:decoration-accent">
                  Hire directly on OnlineJobs.ph
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bezel-shell">
              <form action={formAction} className="bezel-core p-6 sm:p-8">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      placeholder="Marco Rivera"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="marco@brightdental.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-medium text-ink"
                  >
                    Project type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    defaultValue={PROJECT_TYPES[0]}
                    className={cn(inputClass, "appearance-none")}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-surface">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-ink"
                  >
                    Project details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Share your current funnel, workflow bottleneck, or website goals."
                    className={cn(inputClass, "resize-none")}
                  />
                </div>

                {state.message && (
                  <p
                    role="status"
                    className={cn(
                      "mt-4 text-sm",
                      state.success ? "text-accent" : "text-red-400"
                    )}
                  >
                    {state.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={pending}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-[#09090b] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pending ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        strokeWidth={1.75}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                      Send message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="glass-surface fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-2xl border border-white/10 p-4 shadow-2xl"
          >
            <span
              className={cn(
                "mt-0.5 shrink-0",
                toast.success ? "text-accent" : "text-red-400"
              )}
            >
              {toast.success ? (
                <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <AlertCircle className="h-5 w-5" strokeWidth={1.5} />
              )}
            </span>
            <p className="text-sm text-ink">{toast.message}</p>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
              className="ml-auto shrink-0 rounded-md p-1 text-ink-muted transition-colors hover:text-ink"
            >
              <span className="text-lg leading-none">x</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
