"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Volume2 } from "lucide-react";
import { BOOKING_URL, PRIMARY_CTA_LABEL } from "@/data/portfolioData";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ServicesAd() {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  const handlePlay = () => {
    setStarted(true);
    requestAnimationFrame(() => {
      const video = videoRef.current;
      if (!video) return;
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  };

  return (
    <section
      id="services-reel"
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
            Watch how the full stack works together
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
            A 50-second narrated walkthrough of how GoHighLevel, Python, n8n AI,
            and Next.js builds turn traffic into booked calls.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="bezel-shell mt-12"
        >
          <div className="bezel-core overflow-hidden">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#06070a]">
              <video
                ref={videoRef}
                src="/videos/services-ad.mp4"
                poster="/videos/services-ad-poster.jpg"
                controls={started}
                playsInline
                preload="metadata"
                aria-label="Franz Lyster Services Overview narrated video"
                className="h-full w-full object-cover"
              />

              {!started && (
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label="Play narrated services overview video with sound"
                  className="group absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-300 hover:bg-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ink text-[#09090b] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-active:scale-95">
                    <Play
                      className="ml-1 h-8 w-8 fill-current"
                      strokeWidth={1.5}
                    />
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                  <Volume2
                    className="h-4 w-4 text-accent"
                    strokeWidth={1.5}
                  />
                  Narrated overview (0:49)
                </span>
                <span className="text-ink-muted">
                  GoHighLevel, Python APIs, n8n AI, Next.js &amp; WordPress
                </span>
              </div>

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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
