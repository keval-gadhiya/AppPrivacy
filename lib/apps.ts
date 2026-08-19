import { definePrivacy } from "./privacy";
import type { AppEntry } from "./types";

/* ────────────────────────────────────────────────────────────────────────
 * THE ONLY FILE YOU EDIT TO ADD AN APP.
 *
 * Apps are listed in Daily App series order (Day 1, Day 2, …). The homepage
 * follows this order. Each entry generates its policy page, metadata, and
 * sitemap entry automatically.
 * ──────────────────────────────────────────────────────────────────────── */

export const apps: AppEntry[] = [
  // Day 1
  definePrivacy({
    slug: "promptvault",
    name: "PromptVault",
    tagline: "Offline AI Prompt Library",
    lastUpdated: "2026-07-20",
    description:
      "A private offline library for saving, organizing and searching AI prompts.",
    introduction: [
      "PromptVault is a private, offline-first library for storing and organizing AI prompts. It helps users save prompts for ChatGPT, Claude, Gemini, and other AI tools using folders, tags, favorites, and search.",
      "PromptVault is designed to work entirely on your device. We do not require an account, operate any servers, or collect your personal information.",
      "This Privacy Policy explains how PromptVault handles your information.",
    ],
    privacySummary: [
      "Prompts stored locally",
      "No account required",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "PromptVault does not collect any personal information.",
        "Everything you create—including prompts, folders, tags, favorites, and notes—remains stored only on your device.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All content is stored locally using on-device storage.",
        "No information is transmitted to external servers.",
      ],
    },
    thirdPartyServices: {
      paragraphs: ["PromptVault does not use:"],
      bullets: [
        "Analytics",
        "Advertising SDKs",
        "AI APIs",
        "Authentication services",
        "Cloud databases",
      ],
    },
  }),

  // Day 2
  definePrivacy({
    slug: "habitsphere",
    name: "HabitSphere",
    tagline: "Gentle Habit Tracker",
    lastUpdated: "2026-07-20",
    description:
      "A calm habit tracker focused on consistency instead of streak pressure.",
    introduction: [
      "HabitSphere helps you build healthy routines using a gentle philosophy where missed days are treated as rest days instead of failure. Inspired by Apple's design language, the app focuses on consistency without guilt.",
      "HabitSphere has been intentionally built to run completely offline without accounts, servers, or tracking.",
    ],
    privacySummary: [
      "Habits stored locally",
      "No account required",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "HabitSphere does not collect any personal information.",
        "Your habits, completion history, reminders, and settings remain only on your device.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All habit information is stored locally and never uploaded.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "HabitSphere does not use external analytics, advertising, authentication, or cloud storage services.",
      ],
    },
  }),

  // Day 3
  definePrivacy({
    slug: "naam-jap",
    name: "Naam Jap",
    tagline: "Offline Mantra & Mala Counter",
    lastUpdated: "2026-07-25",
    description:
      "Naam Jap is an offline mantra and mala counter that helps users maintain their daily spiritual practice.",
    contactEmail: "kevalgadhiya2011@gmail.com",
    introduction: [
      "Naam Jap is an offline mantra and mala counter that helps users maintain their daily spiritual practice. Keep daily counts, manage your naam library, and build a calm practice rhythm — entirely on your device.",
      "Naam Jap does not require an account or login. We do not operate practice servers, and we do not collect your personal information.",
      "This Privacy Policy explains how Naam Jap handles your information.",
    ],
    privacySummary: [
      "No account required",
      "No login",
      "No analytics",
      "No advertising",
      "No tracking",
      "No cloud sync",
      "No third-party data sharing",
      "No personal data collected",
    ],
    informationWeCollect: {
      paragraphs: [
        "Naam Jap does not collect any personal information.",
        "Everything you create — including your optional display name, naam library, daily counts, goals, appearance preference, haptic preferences, and reminder settings — remains stored only on your device.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All practice data stays entirely on your device using on-device storage.",
        "There is no cloud sync and no remote server operated by us for practice data. No information is transmitted to external servers.",
        "If you enable system backups (such as iCloud Backup or Google backup), your app data may be included in those encrypted backups, which are governed by Apple’s or Google’s privacy policies. Deleting the app removes its data from your device.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "Naam Jap does not share data with third parties. The app does not use:",
      ],
      bullets: [
        "Analytics SDKs",
        "Advertising SDKs",
        "Tracking or attribution tools",
        "Authentication services",
        "Cloud databases for practice data",
      ],
    },
    extraSections: [
      {
        id: "notifications",
        heading: "Notifications",
        paragraphs: [
          "If you enable the daily reminder, the operating system delivers a local notification at the time you chose.",
          "Local notifications are used only for reminder functionality. Reminder scheduling stays on your device and notification data is never sent to external servers.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Support", href: "/privacy/naam-jap/support/" },
      { label: "Terms of Service", href: "/privacy/naam-jap/terms/" },
    ],
  }),

  // Day 4
  definePrivacy({
    slug: "docscan",
    name: "DocScan",
    tagline: "Private Document Scanner",
    lastUpdated: "2026-07-20",
    description:
      "Scan, crop and export documents directly from your device.",
    introduction: [
      "DocScan allows users to scan paper documents, crop pages, enhance images, and export professional PDF files directly from their device.",
      "Your scanned documents remain under your control unless you intentionally choose to share them.",
    ],
    privacySummary: [
      "Documents stored locally",
      "Camera access only for scanning",
      "No cloud upload",
      "No analytics",
      "No advertising",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "DocScan does not collect personal information.",
        "The app requests camera permission only to scan documents.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "Scanned images and exported PDFs are stored locally on your device.",
        "Nothing is uploaded automatically.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "DocScan does not use cloud OCR services, analytics platforms, advertising SDKs, or external document processing.",
      ],
    },
  }),

  // Day 7
  definePrivacy({
    slug: "75-hard",
    name: "75 Hard",
    tagline: "Daily Challenge Companion",
    lastUpdated: "2026-07-20",
    description:
      "Track your progress through the 75 Hard challenge with offline daily logging.",
    introduction: [
      "75 Hard helps users track daily progress throughout the 75 Hard challenge by recording completed tasks, habits, and milestones.",
      "All progress is stored locally, giving users full ownership of their data.",
    ],
    privacySummary: [
      "Progress stored locally",
      "No account required",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "75 Hard does not collect personal information.",
        "Your progress, daily logs, and completion history remain only on your device.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All challenge information is stored locally.",
        "Nothing is transmitted externally.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "75 Hard does not integrate with advertising, analytics, authentication, or cloud services.",
      ],
    },
  }),

  // Day 8
  definePrivacy({
    slug: "gratitude",
    name: "Gratitude",
    tagline: "Three Good Things",
    lastUpdated: "2026-07-20",
    description:
      "A beautiful gratitude journal for recording three positive moments every day.",
    introduction: [
      'Gratitude is a beautifully designed journal inspired by the "Three Good Things" reflection method. It encourages users to record daily gratitude, answer guided prompts, track moods, and revisit meaningful memories over time.',
      "Everything you write stays completely private on your own device.",
    ],
    privacySummary: [
      "Journal entries stored locally",
      "No account required",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "Gratitude does not collect personal information.",
        "Your journal entries, moods, reflections, prompts, and memories remain stored locally.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All gratitude entries are securely stored on your device.",
        "Nothing is uploaded to external servers.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "Gratitude does not use analytics, advertising, authentication providers, cloud databases, or AI services.",
      ],
    },
  }),

  // Day 10
  definePrivacy({
    slug: "dailytodo",
    name: "Daily Todo",
    tagline: "Calm Offline Weekly Planner",
    lastUpdated: "2026-07-28",
    description:
      "An offline daily todo for planning your week and reviewing past completion — stored only on your device.",
    introduction: [
      "Daily Todo is a calm, offline-first weekly planner. Plan tasks across the week, mark them complete, and review your history with a contribution-style calendar — entirely on your iPhone.",
      "Daily Todo does not require an account or login. We do not operate servers for your tasks, and we do not collect your personal information.",
      "This Privacy Policy explains how Daily Todo handles your information.",
    ],
    privacySummary: [
      "Tasks stored locally",
      "No account required",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "No tracking",
      "Offline only",
    ],
    informationWeCollect: {
      paragraphs: [
        "Daily Todo does not collect any personal information.",
        "Everything you create — including task titles, completion status, dates, sort order, and appearance preference — remains stored only on your device.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All tasks and preferences are stored locally using on-device storage.",
        "There is no cloud sync and no remote server operated by us for your tasks. No information is transmitted to external servers.",
        "If you enable system backups (such as iCloud Backup), your app data may be included in those encrypted backups, which are governed by Apple’s privacy policies. Deleting the app removes its data from your device.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "Daily Todo does not share data with third parties. The app does not use:",
      ],
      bullets: [
        "Analytics SDKs",
        "Advertising SDKs",
        "Tracking or attribution tools",
        "Authentication services",
        "Cloud databases",
        "Runtime font downloads or other network services",
      ],
    },
    relatedLinks: [
      { label: "Support", href: "/support/dailytodo/" },
    ],
  }),

  // Day 11
  definePrivacy({
    slug: "remain",
    name: "Time Remaining",
    tagline: "Make what's left visible",
    lastUpdated: "2026-07-31",
    description:
      "Visualize the remaining time in your day, week, month, year and life — completely offline.",
    introduction: [
      "Time Remaining is a calm, offline reflection app that helps you visualize the remaining time in your day, week, month, year, and life. It is not a productivity tracker — it makes what is left visible so you can reflect with clarity.",
      "You can see remaining hours today, remaining days in the week, month, and year, view life as grids, save important future moments, and customize assumed lifespan, appearance, week start, and time format — entirely on your device.",
      "Time Remaining does not require an account or login. There is no registration. We do not operate servers for your data, and we do not collect your personal information.",
      "This Privacy Policy explains how Time Remaining handles your information.",
    ],
    privacySummary: [
      "Preferences and moments stored locally",
      "No account required",
      "No login",
      "No registration",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "No tracking",
      "Offline-first",
    ],
    informationWeCollect: {
      paragraphs: [
        "Time Remaining does not collect any personal information.",
        "Any data you enter stays only on your device. Locally stored data may include:",
      ],
      bullets: [
        "Date of Birth",
        "Assumed Lifespan",
        "Theme Preference",
        "Week Start Preference",
        "Time Format Preference",
        "Personal Moments",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All of your data is stored locally using on-device storage.",
        "Time Remaining works entirely offline. No internet connection is required.",
        "There is no cloud sync, no remote server operated by us, and no data uploads. Nothing is transmitted to external servers.",
        "If you enable system backups (such as iCloud Backup), your app data may be included in those encrypted backups, which are governed by Apple’s privacy policies. Deleting the app removes its data from your device.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "Time Remaining does not use third-party services. The app does not include:",
      ],
      bullets: [
        "Analytics",
        "Advertising",
        "Tracking or attribution tools",
        "Authentication services",
        "Cloud databases",
        "Any other third-party SDKs that collect or transmit your data",
      ],
    },
    extraSections: [
      {
        id: "permissions",
        heading: "Permissions",
        paragraphs: [
          "Time Remaining does not request sensitive device permissions. Specifically:",
        ],
        bullets: [
          "Camera — No",
          "Photos — No",
          "Location — No",
          "Contacts — No",
          "Bluetooth — No",
          "Microphone — No",
          "Notifications — No",
          "Tracking — No",
        ],
      },
      {
        id: "data-deletion",
        heading: "Data Deletion",
        paragraphs: [
          "Deleting the application removes all locally stored data from your device.",
        ],
      },
    ],
    relatedLinks: [{ label: "Support", href: "/support/remain/" }],
  }),

  // macOS — MacDangles
  definePrivacy({
    slug: "macdangles",
    name: "MacDangles",
    tagline: "A little luck for your Mac",
    lastUpdated: "2026-08-19",
    contactEmail: "kevalgadhiya2011@gmail.com",
    description:
      "MacDangles hangs a lucky charm from the top of your Mac screen — completely offline, with no account and no tracking.",
    introduction: [
      "MacDangles is a tiny macOS menu-bar app that hangs a lucky charm from the top of your screen. The charm swings with gentle physics, and you can drag it, flick it, or hide it whenever you like.",
      "MacDangles does not require an account or login. It works entirely offline. We do not operate servers, and we do not collect your personal information.",
      "This Privacy Policy explains how MacDangles handles your information.",
    ],
    privacySummary: [
      "Settings stored locally",
      "No account required",
      "No login",
      "No cloud sync",
      "No analytics",
      "No advertising",
      "No tracking",
      "Works fully offline",
    ],
    informationWeCollect: {
      paragraphs: [
        "MacDangles does not collect any personal information.",
        "Everything the app uses — your chosen charm, its size, rope length, position, and any custom charm image you add — remains stored only on your Mac.",
      ],
    },
    howDataIsStored: {
      paragraphs: [
        "All settings are stored locally using on-device storage, and any custom charm image you import is copied into the app's own sandbox container on your Mac.",
        "MacDangles works entirely offline. There is no cloud sync and no remote server operated by us. No information is transmitted to external servers.",
        "If you enable system backups (such as iCloud Backup), the app's local data may be included in those encrypted backups, which are governed by Apple's privacy policies. Deleting the app removes its data from your Mac.",
      ],
    },
    thirdPartyServices: {
      paragraphs: [
        "MacDangles does not share data with third parties. The app does not use:",
      ],
      bullets: [
        "Analytics SDKs",
        "Advertising SDKs",
        "Tracking or attribution tools",
        "Authentication services",
        "Cloud databases",
        "Any network services",
      ],
    },
    extraSections: [
      {
        id: "permissions",
        heading: "Permissions",
        paragraphs: [
          "MacDangles does not request sensitive permissions. It only reads an image file you explicitly choose when adding a custom charm, and that file is copied locally. Specifically:",
        ],
        bullets: [
          "Camera — No",
          "Photos — No",
          "Location — No",
          "Contacts — No",
          "Microphone — No",
          "Network — No",
          "Tracking — No",
        ],
      },
      {
        id: "data-deletion",
        heading: "Data Deletion",
        paragraphs: [
          "Deleting the application removes all locally stored data from your Mac.",
        ],
      },
    ],
  }),
];

/* ── Derived lookups (do not edit) ───────────────────────────────────────── */

export const appsBySlug: Record<string, AppEntry> = Object.fromEntries(
  apps.map((app) => [app.slug, app])
);

export function getApp(slug: string): AppEntry | undefined {
  return appsBySlug[slug];
}

export const allSlugs: string[] = apps.map((app) => app.slug);

/** Apps in Daily series order (Day 1 → Day N) — used by the index page. */
export const appsInOrder: AppEntry[] = apps;
