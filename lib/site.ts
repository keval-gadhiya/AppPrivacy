/**
 * Site-wide constants. Update these once and every page follows.
 */

/** Centralized Save Later privacy / support contact — change only here. */
export const CONTACT_EMAIL = "PLACEHOLDER_EMAIL";

/** Contact used by other app policy pages in this repo. */
export const DEFAULT_APPS_CONTACT_EMAIL = "kevalgadhiya2011@gmail.com";

export const site = {
  name: "Save Later",
  tagline: "Keep what matters. Come back when you're ready.",
  slogan: "Your things. Saved privately. Ready when you are.",
  description:
    "Save links, notes, ideas, favorites, reminders, and passwords in one private, organized place.",
  /** Production URL where this static site is hosted (GitHub Pages). */
  url: "https://keval-gadhiya.github.io/AppPrivacy",
  publisher: "Keval Gadhiya",
  /** Save Later contact — change CONTACT_EMAIL above. */
  contactEmail: CONTACT_EMAIL,
  /** Fallback for other app policy pages in this repo. */
  defaultContactEmail: DEFAULT_APPS_CONTACT_EMAIL,
  lastUpdated: "2026-08-09",
  copyrightYear: 2026,
  platforms: "iOS",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Privacy Policy", href: "/privacy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Support", href: "/support/" },
] as const;

export type NavItem = (typeof nav)[number];
