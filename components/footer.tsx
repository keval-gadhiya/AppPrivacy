import Link from "next/link";
import { Container } from "@/components/container";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface/60">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="text-[1.05rem] font-semibold tracking-tightish text-ink">
              {site.name}
            </p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2.5 sm:items-end">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-ink-body underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-ink-muted">
          © {site.copyrightYear} {site.publisher}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
