export type Feature = {
  id: string;
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    id: "links",
    title: "Save Links",
    description:
      "Keep useful websites, articles, jobs, products, videos, and inspiration in one place.",
  },
  {
    id: "notes",
    title: "Notes & Context",
    description:
      "Add personal notes so you remember why you saved something.",
  },
  {
    id: "tags",
    title: "Tags & Collections",
    description:
      "Organize saved content around the things that matter to you.",
  },
  {
    id: "favorites",
    title: "Favorites",
    description: "Keep your most important saves close at hand.",
  },
  {
    id: "reminders",
    title: "Reminders",
    description: "Set a reminder to come back to something later.",
  },
  {
    id: "vault",
    title: "Password Vault",
    description:
      "Store usernames and passwords in a protected vault secured by iOS device authentication.",
  },
];
