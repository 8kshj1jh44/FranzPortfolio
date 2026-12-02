"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  ArrowRight,
  Bell,
  Braces,
  CalendarClock,
  ChevronDown,
  Code2,
  Database,
  Download,
  FileText,
  Mail,
  Pause,
  Play,
  Sparkles,
  Table,
  TrendingUp,
  Volume2,
  VolumeX,
  Webhook,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  AUTOMATION_FILTERS,
  type AutomationWorkflow,
} from "@/data/portfolioData";
import { cn } from "@/lib/utils";

type FilterValue = (typeof AUTOMATION_FILTERS)[number];

function nodeIconFor(label: string): LucideIcon {
  const text = label.toLowerCase();
  if (/trigger|webhook|chat trigger/.test(text)) return Webhook;
  if (/calendar|event|appointment|schedule|availability/.test(text))
    return CalendarClock;
  if (/sheet|spreadsheet|table|append|row/.test(text)) return Table;
  if (/mail|email|send|gmail/.test(text)) return Mail;
  if (/ai|llm|gpt|gemini|agent|assistant|conversation/.test(text))
    return Sparkles;
  if (/alert|discord|slack|telegram|notif|escalat/.test(text)) return Bell;
  if (/db|database|storage|appwrite|supabase|backup|cloud|drive/.test(text))
    return Database;
  if (/parse|json|code|script|extract|transform|validate/.test(text))
    return Code2;
  if (/export|publish|cms|draft|file|doc/.test(text)) return FileText;
  return Workflow;
}

function FlowDiagram({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-y-2">
      {nodes.map((label, i) => {
        const Icon = nodeIconFor(label);
        return (
          <div key={label} className="flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-secondary">
              <Icon className="h-3 w-3 text-accent" strokeWidth={1.5} />
              {label}
            </span>
            {i < nodes.length - 1 && (
              <span
                className="mx-1.5 text-xs text-ink-muted"
                aria-hidden="true"
              >
                -&gt;
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function WorkflowCard({ automation }: { automation: AutomationWorkflow }) {
  const [payloadOpen, setPayloadOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [hoverPlaying, setHoverPlaying] = useState(false);
  const [audioMode, setAudioMode] = useState(false);
  const videoEl = useRef<HTMLVideoElement | null>(null);
  const reduceMotion = useReducedMotion();

  const canPlayVideo = !!automation.video && !videoFailed;
  const showVideo = (audioMode || (hoverPlaying && !reduceMotion)) && canPlayVideo;

  const attachVideo = (video: HTMLVideoElement | null) => {
    videoEl.current = video;
    if (!video) return;
    video.muted = !audioMode;
    video.play().catch(() => {});
  };

  const toggleNarratedPlay = () => {
    if (!canPlayVideo) return;
    if (audioMode) {
      setAudioMode(false);
      setHoverPlaying(false);
      return;
    }
    setAudioMode(true);
    setHoverPlaying(true);
    requestAnimationFrame(() => {
      const video = videoEl.current;
      if (!video) return;
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  };

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="bezel-shell flex h-full flex-col"
      onMouseEnter={() => setHoverPlaying(true)}
      onMouseLeave={() => {
        if (!audioMode) setHoverPlaying(false);
      }}
    >
      <div className="bezel-core flex flex-1 flex-col overflow-hidden">
        {automation.screenshot && (
          <div className="border-b border-white/[0.06]">
            <div
              className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#06070a]"
              onClick={toggleNarratedPlay}
            >
              {showVideo ? (
                <video
                  ref={attachVideo}
                  src={automation.video}
                  aria-label={`${automation.title} narrated demo`}
                  autoPlay
                  loop={!audioMode}
                  muted={!audioMode}
                  controls={audioMode}
                  playsInline
                  onEnded={() => {
                    if (audioMode) {
                      setAudioMode(false);
                      setHoverPlaying(false);
                    }
                  }}
                  onError={() => setVideoFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={automation.screenshot}
                  alt={`${automation.title} workflow diagram`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top brightness-90 contrast-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
                />
              )}
            </div>

            {canPlayVideo && (
              <div className="flex items-center justify-between gap-2 bg-surface-2/60 px-4 py-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  {audioMode ? (
                    <Volume2
                      className="h-3.5 w-3.5 text-accent"
                      strokeWidth={1.75}
                    />
                  ) : showVideo ? (
                    <VolumeX
                      className="h-3.5 w-3.5 text-ink-muted"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <Play
                      className="h-3 w-3 text-accent"
                      strokeWidth={1.75}
                    />
                  )}
                  {audioMode
                    ? "Playing narrated ad with sound"
                    : showVideo
                      ? "Muted preview (tap for narration)"
                      : "Narrated demo ready"}
                </span>
                <button
                  type="button"
                  onClick={toggleNarratedPlay}
                  className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
                >
                  {audioMode ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={1.75} />
                      Stop
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3 w-3 text-accent" strokeWidth={1.75} />
                      Play with sound
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-surface-2 px-3 py-1 font-mono text-[11px] text-ink-secondary">
              <Zap className="h-3 w-3 text-accent" strokeWidth={1.5} />
              {automation.trigger}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
              <TrendingUp className="h-3 w-3" strokeWidth={1.5} />
              {automation.metricBadge}
            </span>
          </div>

          <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
            {automation.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {automation.description}
          </p>

          <div className="mt-5 rounded-xl border border-white/[0.06] bg-background/60 p-3.5">
            <p className="mb-2.5 font-mono text-[11px] text-ink-muted">
              Workflow pipeline
            </p>
            <FlowDiagram nodes={automation.flowNodes} />
          </div>

          <div className="mt-auto pt-5">
            <button
              type="button"
              onClick={() => setPayloadOpen((v) => !v)}
              aria-expanded={payloadOpen}
              className="flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-surface-2 px-3.5 py-2.5 text-left text-sm text-ink-secondary transition-colors hover:border-white/20 hover:text-ink"
            >
              <span className="inline-flex items-center gap-2">
                <Braces className="h-4 w-4 text-accent" strokeWidth={1.5} />
                Inspect sample payload
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-300",
                  payloadOpen && "rotate-180"
                )}
                strokeWidth={1.5}
              />
            </button>

            <AnimatePresence initial={false}>
              {payloadOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 overflow-hidden rounded-xl border border-white/[0.06] bg-background"
                >
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink-secondary">
                    {automation.samplePayload}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
              <Link
                href={`/automations/${automation.id}`}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-ink"
              >
                Read case study
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>

              <div className="flex items-center gap-2">
                {automation.githubUrl && (
                  <a
                    href={automation.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-white/20 hover:text-ink"
                  >
                    <GitHubLogoIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {automation.workflowFile && (
                  <a
                    href={automation.workflowFile}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <Download
                      className="h-3.5 w-3.5 text-accent"
                      strokeWidth={1.5}
                    />
                    JSON
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function AutomationShowcase({
  automations,
}: {
  automations: AutomationWorkflow[];
}) {
  const [filter, setFilter] = useState<FilterValue>("All");
  const reduceMotion = useReducedMotion();

  const visible =
    filter === "All"
      ? automations
      : automations.filter((a) => a.category === filter);

  return (
    <div>
      <div className="mb-10 max-w-2xl">
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
          Automation Workflows
        </h2>
        <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
          Production GoHighLevel and n8n systems that qualify leads in seconds,
          confirm consultations automatically, and eliminate manual operations.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {AUTOMATION_FILTERS.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 active:scale-[0.98]",
              filter === category
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-white/10 bg-surface text-ink-secondary hover:border-white/20 hover:text-ink"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        layout={!reduceMotion}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((automation) => (
            <WorkflowCard key={automation.id} automation={automation} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
