"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BOOKING_URL, PRIMARY_CTA_LABEL } from "@/data/portfolioData";
import { cn, navigateToHash } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Automations", href: "#automations" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

const handleNavClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  e.preventDefault();
  navigateToHash(href);
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-40 border-b border-white/[0.06]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-semibold text-[#09090b] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
            FL
          </span>
          <span className="whitespace-nowrap text-sm font-medium tracking-tight text-ink">
            Franz Lyster
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm text-ink-secondary transition-colors duration-200 hover:bg-white/[0.05] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center md:flex">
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

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink transition-colors hover:bg-white/[0.05] md:hidden"
        >
          {open ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden border-t border-white/[0.06] bg-surface transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        )}
      >
        <div className="space-y-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setOpen(false);
                handleNavClick(e, link.href);
              }}
              className="block rounded-xl px-3.5 py-2.5 text-sm text-ink-secondary transition-colors hover:bg-white/[0.05] hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="cta-primary group mt-3 w-full"
          >
            <span>{PRIMARY_CTA_LABEL}</span>
            <span className="cta-primary-icon" aria-hidden="true">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
