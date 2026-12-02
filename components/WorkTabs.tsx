"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LayoutGrid, User, Workflow } from "lucide-react";
import WebProjects from "@/components/WebProjects";
import AutomationShowcase from "@/components/AutomationShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import { AUTOMATION_WORKFLOWS, WEB_PROJECTS } from "@/data/portfolioData";
import { cn, scrollToHash } from "@/lib/utils";

type TabKey = "automations" | "projects" | "experience";

const TABS: Array<{
  key: TabKey;
  label: string;
  hash: string;
  icon: typeof Workflow;
}> = [
  { key: "automations", label: "Automations", hash: "#automations", icon: Workflow },
  { key: "projects", label: "Web Projects", hash: "#projects", icon: LayoutGrid },
  { key: "experience", label: "Experience", hash: "#experience", icon: User },
];

const PANELS: Record<TabKey, React.ReactNode> = {
  automations: <AutomationShowcase automations={AUTOMATION_WORKFLOWS} />,
  projects: <WebProjects projects={WEB_PROJECTS} />,
  experience: <ExperienceSection />,
};

const WORK_HASHES = new Set(["#automations", "#projects", "#experience"]);

function tabFromHash(hash: string): TabKey | null {
  if (hash === "#automations") return "automations";
  if (hash === "#projects") return "projects";
  if (hash === "#experience") return "experience";
  return null;
}

export default function WorkTabs() {
  const [active, setActive] = useState<TabKey>("automations");
  const reduceMotion = useReducedMotion();
  const initialized = useRef(false);

  useEffect(() => {
    const syncFromHash = (shouldScroll: boolean) => {
      const hash = window.location.hash;
      const mapped = tabFromHash(hash);
      if (mapped) {
        setActive(mapped);
        if (shouldScroll) {
          requestAnimationFrame(() => scrollToHash(hash));
        }
      }
    };

    syncFromHash(WORK_HASHES.has(window.location.hash));
    initialized.current = true;

    const onHashChange = () => syncFromHash(true);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleSelect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: (typeof TABS)[number]
  ) => {
    e.preventDefault();
    setActive(tab.key);
    if (window.location.hash !== tab.hash) {
      window.history.pushState(null, "", tab.hash);
    }
    if (initialized.current) {
      scrollToHash("#work");
    }
  };

  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          role="tablist"
          aria-label="Portfolio work categories"
          className="mb-12 inline-flex flex-wrap gap-1.5 rounded-full border border-white/[0.08] bg-surface p-1.5"
        >
          {TABS.map((tab) => {
            const isActive = active === tab.key;
            const Icon = tab.icon;
            return (
              <a
                key={tab.key}
                href={tab.hash}
                role="tab"
                aria-selected={isActive}
                onClick={(e) => handleSelect(e, tab)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.98]",
                  isActive
                    ? "bg-ink text-[#09090b]"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {tab.label}
              </a>
            );
          })}
        </div>

        {/* All panels stay mounted in the DOM so search & AI crawlers index every section */}
        {TABS.map((tab) => {
          const isActive = active === tab.key;
          return (
            <motion.div
              key={tab.key}
              role="tabpanel"
              hidden={!isActive}
              initial={false}
              animate={
                isActive || reduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {PANELS[tab.key]}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
