import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";
import { PageHeader } from "@/components/page-header";
import { privacySections } from "@/lib/privacy-content";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Save Later handles information — local-first saves, Keychain-backed passwords, and optional reminders.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    title: "Privacy Policy · Save Later",
    description:
      "How Save Later handles information — local-first saves, Keychain-backed passwords, and optional reminders.",
    url: `${site.url}/privacy/`,
  },
};

export default function PrivacyPage() {
  return (
    <article className="animate-fade-in">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        meta={
          <time dateTime={site.lastUpdated}>
            Last updated {formatDate(site.lastUpdated)}
          </time>
        }
        description="Clear information about how Save Later handles your data on device — written for people, not just lawyers."
      />
      <LegalDocument sections={privacySections} />
    </article>
  );
}
