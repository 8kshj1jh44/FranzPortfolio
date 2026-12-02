import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Braces,
  Download,
  TrendingUp,
  Zap,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  AUTOMATION_WORKFLOWS,
  BOOKING_URL,
  PRIMARY_CTA_LABEL,
} from "@/data/portfolioData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return AUTOMATION_WORKFLOWS.map((automation) => ({ id: automation.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const automation = AUTOMATION_WORKFLOWS.find((a) => a.id === params.id);
  if (!automation) return {};
  const title = `${automation.title} - Automation Case Study`;
  const images = automation.screenshot
    ? [
        {
          url: automation.screenshot,
          alt: `${automation.title} workflow architecture`,
        },
      ]
    : undefined;

  return {
    title,
    description: automation.description,
    alternates: { canonical: `/automations/${automation.id}` },
    openGraph: {
      type: "article",
      title,
      description: automation.description,
      url: `/automations/${automation.id}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: automation.description,
      images: automation.screenshot ? [automation.screenshot] : undefined,
    },
  };
}

function FlowDiagram({ nodes }: { nodes: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-y-2.5">
      {nodes.map((label, i) => (
        <div key={label} className="flex items-center">
          <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-surface-2 px-3 py-1.5 font-mono text-xs text-ink-secondary">
            {label}
          </span>
          {i < nodes.length - 1 && (
            <span className="mx-2 text-xs text-ink-muted" aria-hidden="true">
              -&gt;
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AutomationDetailPage({ params }: Props) {
  const automation = AUTOMATION_WORKFLOWS.find((a) => a.id === params.id);
  if (!automation) notFound();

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
            name: "Automations",
            item: `${SITE_URL}/#automations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: automation.title,
            item: `${SITE_URL}/automations/${automation.id}`,
          },
        ],
      },
      {
        "@type": "HowTo",
        name: automation.title,
        description: automation.description,
        image: automation.screenshot
          ? `${SITE_URL}${encodeURI(automation.screenshot)}`
          : undefined,
        step: automation.flowNodes.map((node, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: node,
        })),
      },
      {
        "@type": "SoftwareApplication",
        name: automation.title,
        description: automation.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Cloud",
        author: { "@id": `${SITE_URL}/#person` },
        url: `${SITE_URL}/automations/${automation.id}`,
      },
      ...(automation.video
        ? [
            {
              "@type": "VideoObject",
              name: `${automation.title} Demo`,
              description: automation.description,
              thumbnailUrl: automation.screenshot
                ? `${SITE_URL}${encodeURI(automation.screenshot)}`
                : `${SITE_URL}/opengraph-image`,
              contentUrl: `${SITE_URL}${encodeURI(automation.video)}`,
              uploadDate: "2026-10-29",
            },
          ]
        : []),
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
          href="/#automations"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to automations
        </Link>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-surface-2 px-3 py-1 font-mono text-xs text-ink-secondary">
                <Zap className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                {automation.trigger}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                {automation.metricBadge}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-5xl">
              {automation.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {automation.githubUrl && (
              <a
                href={automation.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary"
              >
                <GitHubLogoIcon className="h-4 w-4" />
                View on GitHub
              </a>
            )}
            {automation.workflowFile && (
              <a
                href={automation.workflowFile}
                download
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#09090b] transition-all hover:bg-white active:scale-[0.98]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                Download workflow JSON
              </a>
            )}
          </div>
        </div>

        <p className="mt-6 max-w-[64ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
          {automation.description}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-3">
            {automation.video ? (
              <div className="bezel-shell">
                <div className="bezel-core overflow-hidden bg-[#06070a]">
                  <video
                    src={automation.video}
                    poster={automation.screenshot}
                    controls
                    muted
                    playsInline
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            ) : (
              automation.screenshot && (
                <div className="bezel-shell">
                  <div className="bezel-core overflow-hidden">
                    <div className="relative aspect-[16/10] w-full bg-[#06070a]">
                      <Image
                        src={automation.screenshot}
                        alt={`${automation.title} workflow screenshot`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              )
            )}

            <div className="bezel-shell">
              <div className="bezel-core p-6">
                <h2 className="text-sm font-medium text-ink">
                  Workflow pipeline
                </h2>
                <div className="mt-4">
                  <FlowDiagram nodes={automation.flowNodes} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bezel-shell h-full">
              <div className="bezel-core flex h-full flex-col overflow-hidden">
                <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3">
                  <Braces className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span className="font-mono text-xs text-ink-secondary">
                    sample-payload.json
                  </span>
                </div>
                <pre className="max-h-[520px] flex-1 overflow-auto p-5 font-mono text-xs leading-relaxed text-ink-secondary">
                  {automation.samplePayload}
                </pre>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <p className="text-sm text-ink-secondary">
            Want a workflow like this built directly inside your GoHighLevel or
            n8n stack?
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
