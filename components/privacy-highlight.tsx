import Link from "next/link";
import { Container } from "@/components/container";

export function PrivacyHighlight() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="border-t border-line py-16 sm:py-20"
    >
      <Container>
        <div className="rounded-2xl border border-line bg-surface px-6 py-10 sm:px-10 sm:py-12">
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Privacy
          </p>
          <h2
            id="privacy-heading"
            className="mt-3 font-display text-[1.9rem] tracking-tightish text-ink sm:text-[2.25rem]"
          >
            Designed local-first
          </h2>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-body">
            Save Later is designed so user-created saves and password information
            remain on your device. Core features work without creating an account
            or signing in. The app does not claim cloud synchronization for your
            local content.
          </p>
          <p className="mt-6">
            <Link
              href="/privacy/"
              className="text-[0.95rem] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2"
            >
              Read the Privacy Policy
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
