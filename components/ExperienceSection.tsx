"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, Download, GraduationCap } from "lucide-react";
import {
  RESUME_DATA,
  type CertificationItem,
  type ExperienceItem,
} from "@/data/resumeData";

const SKILL_GROUPS: Array<{
  key: keyof typeof RESUME_DATA.skills;
  label: string;
}> = [
  { key: "automation", label: "GHL & AI Automation" },
  { key: "frontend", label: "Frontend & SEO" },
  { key: "wordpress", label: "WordPress & PHP" },
  { key: "backend", label: "Python & Backend" },
  { key: "devopsSecurity", label: "DevOps & Security" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  return (
    <Reveal
      delay={index * 0.06}
      className="group relative pl-10 pb-12 last:pb-0 sm:pl-14"
    >
      <span
        className="absolute left-[5px] top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-background transition-transform duration-300 group-hover:scale-125"
        aria-hidden="true"
      />
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
            <Briefcase className="h-3 w-3" strokeWidth={1.5} />
            {item.type}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
            {item.period}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink sm:text-xl">
          {item.role}
        </h3>
        <p className="mt-0.5 text-sm text-ink-secondary">{item.company}</p>

        <ul className="mt-4 space-y-2">
          {item.description.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/[0.07] bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function CertificationCard({ cert }: { cert: CertificationItem }) {
  const previewRef = useRef<HTMLAnchorElement>(null);
  const previewInView = useInView(previewRef, { once: true, margin: "200px" });

  return (
    <Reveal className="h-full">
      <div className="bezel-shell flex h-full flex-col">
        <div className="bezel-core flex flex-1 flex-col p-3">
          <a
            ref={previewRef}
            href={cert.pdfPath}
            download
            aria-label={`Download ${cert.name} certificate`}
            className="group relative block h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-surface-2"
          >
            {previewInView && (
              <iframe
                src={cert.pdfPath}
                title={`${cert.name} certificate`}
                className="h-full w-full bg-white"
              />
            )}
          </a>

          <div className="flex flex-1 flex-col p-2.5">
            <div className="mt-1 flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span className="font-mono">{cert.issuer}</span>
              <span className="tabular-nums font-mono">{cert.year}</span>
            </div>
            <h4 className="mt-2 text-sm font-semibold leading-snug text-ink">
              {cert.name}
            </h4>
            <a
              href={cert.pdfPath}
              download
              className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-medium text-accent transition-colors hover:text-ink"
            >
              Download PDF
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function ExperienceSection() {
  const { experience, skills, certifications, education } = RESUME_DATA;

  return (
    <div>
      <Reveal className="max-w-2xl">
        <h2 className="text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
          Experience &amp; Background
        </h2>
        <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
          {RESUME_DATA.summary}
        </p>
      </Reveal>

      <div className="mt-14">
        <Reveal>
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            Career Timeline
          </h3>
        </Reveal>
        <div className="mt-8">
          <div className="relative">
            <div
              className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10"
              aria-hidden="true"
            />
            {experience.map((item, index) => (
              <TimelineItem key={item.role} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20">
        <Reveal>
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            Technical Stack
          </h3>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <Reveal key={group.key} delay={index * 0.05} className="h-full">
              <div className="bezel-shell h-full">
                <div className="bezel-core h-full p-5 sm:p-6">
                  <p className="mb-4 text-sm font-medium text-ink">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skills[group.key].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-surface-2 px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors duration-200 hover:border-accent/40 hover:text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-16">
        <div className="bezel-shell">
          <div className="bezel-core flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-muted">Education</p>
                <h4 className="mt-1 text-lg font-semibold text-ink">
                  {education.degree}
                </h4>
                <p className="mt-0.5 text-sm text-ink-secondary">
                  {education.school} ({education.period})
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-20">
        <Reveal>
          <h3 className="text-xl font-semibold tracking-tight text-ink">
            Verified Certifications
          </h3>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <CertificationCard key={cert.name} cert={cert} />
          ))}
        </div>
      </div>
    </div>
  );
}
