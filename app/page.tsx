import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import ServicesAd from "@/components/ServicesAd";
import WorkTabs from "@/components/WorkTabs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { FAQS } from "@/data/portfolioData";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://franz-portfolio-psi.vercel.app";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "VideoObject",
      name: "Franz Lyster Services Overview - GHL, Python, n8n AI & Full-Stack Web Builds",
      description:
        "Narrated overview of Franz Lyster's GoHighLevel speed-to-lead workflows, Python API middleware, n8n AI agents, and Next.js and WordPress web builds.",
      thumbnailUrl: `${SITE_URL}/videos/services-ad-poster.jpg`,
      contentUrl: `${SITE_URL}/videos/services-ad.mp4`,
      uploadDate: "2026-12-02",
      duration: "PT49S",
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#09090b]"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <StatsBar />
        <Services />
        <ServicesAd />
        <WorkTabs />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
