import Link from "next/link";
import type { Metadata } from "next";
import { appsInOrder } from "@/lib/apps";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { ArrowIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Other App Privacy Policies",
  description:
    "Privacy policies for other apps by Keval Gadhiya — offline-first and local-first where stated.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/policies/" },
};

export default function PoliciesIndexPage() {
  return (
    <div className="animate-fade-in pb-20 sm:pb-24">
      <PageHeader
        eyebrow="Archive"
        title="Other privacy policies"
        description="Privacy documents for other apps. Save Later has its own dedicated Privacy Policy."
      />

      <Container className="mt-10 max-w-reading">
        <p className="mb-6 text-sm text-ink-muted">
          Looking for Save Later?{" "}
          <Link
            href="/privacy/"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            Read the Save Later Privacy Policy
          </Link>
          .
        </p>

        <nav aria-label="Other privacy policies">
          <ul>
            {appsInOrder.map((app) => (
              <li key={app.slug}>
                <Link
                  href={`/privacy/${app.slug}/`}
                  className="group flex items-center gap-6 border-t border-line py-6 transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[1.1rem] font-semibold tracking-tightish text-ink">
                      {app.name}
                    </span>
                    <span className="mt-1 block text-[0.95rem] leading-snug text-ink-body">
                      {app.tagline}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-[0.8rem] text-ink-faint sm:block">
                    {formatDate(app.content.lastUpdated)}
                  </span>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition-all group-hover:border-ink group-hover:text-ink"
                    aria-hidden="true"
                  >
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-line" />
        </nav>

        <p className="mt-10 text-sm text-ink-muted">
          © {site.copyrightYear} {site.publisher}. All rights reserved.
        </p>
      </Container>
    </div>
  );
}
