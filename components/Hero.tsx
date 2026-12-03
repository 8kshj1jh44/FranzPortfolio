"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { BOOKING_URL, PRIMARY_CTA_LABEL } from "@/data/portfolioData";
import { navigateToHash } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [soundOn, setSoundOn] = useState(false);
  const videoEl = useRef<HTMLVideoElement | null>(null);

  const attachVideo = (video: HTMLVideoElement | null) => {
    videoEl.current = video;
    if (!video) return;
    video.muted = !soundOn;
    video.play().catch(() => {});
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    const video = videoEl.current;
    if (!video) return;
    video.muted = !next;
    if (next) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[620px] rounded-full bg-accent/[0.08] blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="lg:col-span-6">
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            Python Engineer, Software Developer
            <br />
            &amp; GHL Automation Specialist
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="mt-6 max-w-[46ch] text-pretty text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            Custom Python APIs and automation scripts, GoHighLevel
            speed-to-lead workflows, n8n AI agents, and fast Next.js and
            WordPress builds.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary group w-full sm:w-auto"
            >
              <span>{PRIMARY_CTA_LABEL}</span>
              <span className="cta-primary-icon" aria-hidden="true">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </a>

            <a
              href="#automations"
              onClick={(e) => {
                e.preventDefault();
                navigateToHash("#automations");
              }}
              className="cta-secondary w-full sm:w-auto"
            >
              Explore automations
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="bezel-shell">
            <div className="bezel-core overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06070a]">
                {reduceMotion ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/videos/services-ad-poster.jpg"
                    alt="Franz Lyster services overview - GHL, Python, n8n AI and full-stack web builds"
                    className="h-full w-full object-cover object-top brightness-90"
                  />
                ) : (
                  <video
                    ref={attachVideo}
                    src="/videos/services-ad.mp4"
                    poster="/videos/services-ad-poster.jpg"
                    aria-label="Narrated services overview - GoHighLevel, Python, n8n AI, and Next.js and WordPress builds"
                    autoPlay
                    loop
                    muted={!soundOn}
                    controls={soundOn}
                    playsInline
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-4 py-3.5 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    Franz Lyster - Services Overview
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    GHL, Python, n8n AI &amp; web builds in a 49-second film
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {!reduceMotion && (
                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-label={
                        soundOn ? "Mute narration" : "Listen to narration"
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-2 px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink"
                    >
                      {soundOn ? (
                        <>
                          <Volume2
                            className="h-3.5 w-3.5 text-accent"
                            strokeWidth={1.5}
                          />
                          Sound on
                        </>
                      ) : (
                        <>
                          <VolumeX
                            className="h-3.5 w-3.5 text-ink-muted"
                            strokeWidth={1.5}
                          />
                          Listen
                        </>
                      )}
                    </button>
                  )}
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHash("#services");
                    }}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-ink"
                  >
                    See services
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
