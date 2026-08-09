import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="animate-fade-in py-24 sm:py-32">
      <Container className="max-w-reading text-center">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
          404
        </p>
        <h1 className="mt-4 font-display text-[2.5rem] tracking-tighter2 text-ink sm:text-[3rem]">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[1.05rem] leading-relaxed text-ink-body">
          That page doesn’t exist or may have moved. Head home or open the
          Privacy Policy.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="primary">
            Go home
          </Button>
          <Button href="/privacy/" variant="secondary">
            Privacy Policy
          </Button>
        </div>
        <p className="mt-8 text-sm text-ink-muted">
          Or visit{" "}
          <Link
            href="/support/"
            className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            Support
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
