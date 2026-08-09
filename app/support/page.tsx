import type { Metadata } from "next";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/site";
import { supportTopics } from "@/lib/support-content";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Save Later support — saving links, Share Sheet, reminders, favorites, and the password vault.",
  alternates: { canonical: "/support/" },
  openGraph: {
    title: "Support · Save Later",
    description:
      "Save Later support — saving links, Share Sheet, reminders, favorites, and the password vault.",
    url: `${site.url}/support/`,
  },
};

export default function SupportPage() {
  return (
    <div className="animate-fade-in pb-20 sm:pb-24">
      <PageHeader
        eyebrow="Save Later Support"
        title="How can we help?"
        description="Common topics for using Save Later on iOS. For anything else, reach out by email."
      />

      <Container className="mt-10 max-w-reading sm:mt-12">
        <ul className="rounded-2xl border border-line bg-paper">
          {supportTopics.map((topic, index) => (
            <li
              key={topic.title}
              className={
                index === 0 ? "p-5 sm:p-6" : "border-t border-line p-5 sm:p-6"
              }
            >
              <h2 className="text-[1.05rem] font-semibold tracking-tightish text-ink">
                {topic.title}
              </h2>
              <p className="mt-2 text-[1rem] leading-relaxed text-ink-body">
                {topic.body}
              </p>
            </li>
          ))}
        </ul>

        <section
          aria-labelledby="still-need-help"
          className="mt-12 rounded-2xl border border-line bg-surface px-6 py-8 sm:px-8"
        >
          <h2
            id="still-need-help"
            className="text-[1.25rem] font-semibold tracking-tightish text-ink"
          >
            Still need help?
          </h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-body">
            Contact {site.publisher} at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2"
            >
              {site.contactEmail}
            </a>
            .
          </p>
        </section>
      </Container>
    </div>
  );
}
