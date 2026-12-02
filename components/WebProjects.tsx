"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Lock,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { type WebProject } from "@/data/portfolioData";

function hostnameOf(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/+$/, "");
}

function BrowserFrame({ project }: { project: WebProject }) {
  const [failed, setFailed] = useState(false);
  const showImage = !!project.image && !failed;
  const monogram = project.title.charAt(0).toUpperCase();

  return (
    <div className="overflow-hidden border-b border-white/[0.06] bg-surface-2">
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-surface px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-ink-muted">
          <Lock className="h-2.5 w-2.5 shrink-0 text-accent/80" strokeWidth={1.5} />
          <span className="truncate">{hostnameOf(project.liveUrl)}</span>
        </span>
      </div>

      {showImage ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06070a]">
          <Image
            src={project.image as string}
            alt={`${project.title} live website screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setFailed(true)}
            loading="lazy"
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] items-center justify-center bg-surface-2 font-mono text-3xl font-semibold text-ink-muted">
          {monogram}
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: WebProject;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="bezel-shell group flex h-full flex-col"
    >
      <div className="bezel-core flex flex-1 flex-col overflow-hidden">
        <BrowserFrame project={project} />

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-accent">
                {project.category}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-ink">
                {project.title}
              </h3>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-ink-secondary transition-all hover:border-accent/40 hover:text-ink active:scale-95"
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.07] bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-ink-secondary"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.75}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              href={`/projects/${project.id}`}
              className="group/case inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-ink"
            >
              Read case study
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/case:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-[#09090b] transition-all hover:bg-white active:scale-[0.98]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                Live site
              </a>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition-all hover:border-white/25 active:scale-[0.98]"
                >
                  <GitHubLogoIcon className="h-4 w-4" />
                  Source
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function WebProjects({ projects }: { projects: WebProject[] }) {
  return (
    <div>
      <div className="mb-12 max-w-2xl">
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
          Web Projects
        </h2>
        <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-ink-secondary">
          Next.js storefronts and custom WordPress client builds engineered for
          speed, technical SEO, and clear conversion paths.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
