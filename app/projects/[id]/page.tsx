import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  BOOKING_URL,
  PRIMARY_CTA_LABEL,
  WEB_PROJECTS,
} from "@/data/portfolioData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return WEB_PROJECTS.map((project) => ({ id: project.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = WEB_PROJECTS.find((p) => p.id === params.id);
  if (!project) return {};
  const title = `${project.title} - Web Development Case Study`;
  const images = project.image
    ? [{ url: project.image, alt: `${project.title} live website screenshot` }]
    : undefined;

  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: "article",
      title,
      description: project.description,
      url: `/projects/${project.id}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = WEB_PROJECTS.find((p) => p.id === params.id);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Web Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${project.id}`,
          },
        ],
      },
      {
        "@type": "WebApplication",
        name: project.title,
        description: project.description,
        applicationCategory: project.category,
        url: project.liveUrl,
        image: project.image ? `${SITE_URL}${project.image}` : undefined,
        keywords: project.techStack.join(", "),
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: `${SITE_URL}/projects/${project.id}`,
      },
    ],
  };

  return (
    <main className="min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to projects
        </Link>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
          <div>
            <span className="text-xs font-medium text-accent">
              {project.category}
            </span>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl">
              {project.title}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#09090b] transition-all hover:bg-white active:scale-[0.98]"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              Live site
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary"
              >
                <GitHubLogoIcon className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 max-w-[64ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
          {project.description}
        </p>

        {project.metrics && project.metrics.length > 0 && (
          <dl className="mt-10 grid grid-cols-1 divide-y divide-white/[0.06] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col gap-1 py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0"
              >
                <dt className="order-2 text-xs text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="tabular-nums order-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="bezel-shell mt-10">
          <div className="bezel-core overflow-hidden">
            {project.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#06070a]">
                <Image
                  src={project.image}
                  alt={`${project.title} live website screenshot`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-cover object-top"
                />
              </div>
            )}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2">
              <div>
                <h2 className="text-sm font-medium text-ink">Tech stack</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-surface-2 px-3 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-sm font-medium text-ink">
                  Key deliverables
                </h2>
                <ul className="mt-4 space-y-2.5">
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
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <p className="text-sm text-ink-secondary">
            Need a high-converting Next.js storefront or custom WordPress build?
          </p>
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
    </main>
  );
}
