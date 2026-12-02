import type { MetadataRoute } from "next";
import { WEB_PROJECTS, AUTOMATION_WORKFLOWS } from "@/data/portfolioData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const projects = WEB_PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const automations = AUTOMATION_WORKFLOWS.map((automation) => ({
    url: `${SITE_URL}/automations/${automation.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...automations,
    ...projects,
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/llms-full.txt`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
