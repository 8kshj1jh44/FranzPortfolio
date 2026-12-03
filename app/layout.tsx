import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import VisitTracker from "@/components/VisitTracker";
import {
  AUTOMATION_WORKFLOWS,
  BOOKING_URL,
  SERVICES,
  SOCIAL_LINKS,
  TESTIMONIALS,
  WEB_PROJECTS,
} from "@/data/portfolioData";
import { RESUME_DATA } from "@/data/resumeData";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app";

const TITLE =
  "Franz Lyster - Python Engineer, Software Developer & GHL Automation Specialist";
const DESCRIPTION =
  "Hire Franz Lyster Tagalogon, a Python engineer and software developer for custom APIs and automation scripts, GoHighLevel (GHL) speed-to-lead and consultation workflows, n8n AI agents, and conversion-focused Next.js and WordPress development.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Franz Lyster",
  },
  description: DESCRIPTION,
  keywords: [
    "Python engineer",
    "Python developer",
    "freelance Python engineer",
    "software developer",
    "custom software development",
    "Python API development",
    "Python automation scripts",
    "GoHighLevel automation specialist",
    "GHL expert",
    "GoHighLevel speed-to-lead",
    "GHL Conversation AI",
    "GHL no-show automation",
    "n8n automation engineer",
    "n8n AI chatbot developer",
    "AI workflow automation",
    "full-stack web developer",
    "Next.js developer",
    "WordPress custom theme developer",
    "WordPress plugin developer",
    "freelance web developer",
    "med spa automation",
    "dental clinic booking chatbot",
    "agency automation retainer",
    "CRM automation",
    "webhooks",
    "TypeScript",
    "PHP",
  ],
  authors: [{ name: "Franz Lyster Tagalogon", url: SITE_URL }],
  creator: "Franz Lyster Tagalogon",
  publisher: "Franz Lyster Tagalogon",
  category: "technology",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLMs.txt Portfolio Summary" },
        { url: "/llms-full.txt", title: "LLMs.txt Complete Reference" },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Franz Lyster",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "BkiaObjE9k4RPifMjXffR-v-eDwXZ_HF3kBYdgMF2fo",
    other: {
      "msvalidate.01": "09924E29D29ED1C1C1D5506201BD7A5A",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Franz Lyster Tagalogon",
      alternateName: ["Franz Lyster L. Tagalogon", "Franz Lyster"],
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      email: "mailto:franzlyster@gmail.com",
      jobTitle:
        "Python Engineer, Software Developer & GoHighLevel (GHL) Automation Specialist",
      description: RESUME_DATA.summary,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: RESUME_DATA.education.school,
      },
      hasCredential: RESUME_DATA.certifications.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.name,
        recognizedBy: { "@type": "Organization", name: cert.issuer },
      })),
      sameAs: Object.values(SOCIAL_LINKS).filter((link) =>
        link.startsWith("https://"),
      ),
      knowsAbout: [
        "Python Engineering",
        "Software Development",
        "Custom API & Webhook Development",
        "Python Automation & Data Pipelines",
        "GoHighLevel (GHL)",
        "GHL Workflows & Pipelines",
        "Speed-to-Lead SMS Automation",
        "GHL Conversation AI",
        "Appointment Confirmation & No-Show Prevention",
        "Lead Reactivation Automation",
        "n8n Workflow Automation",
        "AI Chatbots & Virtual Receptionists",
        "AI Inbox Triage",
        "Client Onboarding Automation",
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "WordPress Custom Themes & Plugins",
        "PHP",
        "E-Commerce Storefronts",
        "Technical SEO & AI Search Optimization",
        "REST APIs",
        "Appwrite",
        "Supabase",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Franz Lyster - Python Engineering, Software Development & GoHighLevel Automation",
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      description: DESCRIPTION,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      availableLanguage: "English",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "franzlyster@gmail.com",
        url: BOOKING_URL,
        availableLanguage: "English",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Automation & Web Development Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          url: BOOKING_URL,
          itemOffered: {
            "@type": "Service",
            name: service.title,
            serviceType: service.tagline,
            description: service.description,
            audience: {
              "@type": "Audience",
              audienceType: service.idealFor,
            },
            provider: { "@id": `${SITE_URL}/#person` },
            areaServed: "Worldwide",
          },
        })),
      },
      review: TESTIMONIALS.map((t) => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: t.name,
          jobTitle: t.role,
        },
        reviewBody: t.quote,
        itemReviewed: { "@id": `${SITE_URL}/#service` },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Franz Lyster",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#portfolio`,
      name: "Selected Automation Workflows & Web Projects",
      itemListElement: [
        ...AUTOMATION_WORKFLOWS.map((a, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: a.title,
          url: `${SITE_URL}/automations/${a.id}`,
        })),
        ...WEB_PROJECTS.map((p, idx) => ({
          "@type": "ListItem",
          position: AUTOMATION_WORKFLOWS.length + idx + 1,
          name: p.title,
          url: `${SITE_URL}/projects/${p.id}`,
        })),
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt Portfolio Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLMs.txt Complete Reference"
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-QTY3RTVPK1"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-QTY3RTVPK1');`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-ink antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <VisitTracker />
      </body>
    </html>
  );
}
