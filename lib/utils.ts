import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const WORK_TAB_HASHES = new Set(["#projects", "#automations", "#experience"]);

export function scrollToHash(hash: string) {
  if (typeof window === "undefined") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  const id = hash.replace(/^#/, "");
  const target = WORK_TAB_HASHES.has(hash)
    ? document.getElementById("work")
    : id
      ? document.getElementById(id)
      : null;

  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior });
}

export function navigateToHash(hash: string) {
  if (typeof window === "undefined") return;
  if (window.location.hash !== hash) {
    window.history.pushState(null, "", hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }
  scrollToHash(hash);
}
