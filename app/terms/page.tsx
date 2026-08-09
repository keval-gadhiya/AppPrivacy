import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal-document";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";
import { termsSections } from "@/lib/terms-content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for Save Later — appropriate use, responsibilities, and contact information.",
  alternates: { canonical: "/terms/" },
  openGraph: {
    title: "Terms of Use · Save Later",
    description:
      "Terms of Use for Save Later — appropriate use, responsibilities, and contact information.",
    url: `${site.url}/terms/`,
  },
};

export default function TermsPage() {
  return (
    <article className="animate-fade-in">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Use"
        meta={
          <time dateTime={site.lastUpdated}>
            Last updated {formatDate(site.lastUpdated)}
          </time>
        }
        description="A concise overview of how Save Later may be used and what you are responsible for."
      />
      <LegalDocument sections={termsSections} />
    </article>
  );
}
