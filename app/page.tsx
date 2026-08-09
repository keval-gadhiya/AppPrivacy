import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { FeatureGrid } from "@/components/feature-grid";
import { PrivacyHighlight } from "@/components/privacy-highlight";
import { features } from "@/lib/features";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden border-b border-line"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(47,111,237,0.08),_transparent_55%)]"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1
              id="hero-heading"
              className="animate-rise font-display text-[3rem] leading-[1.02] tracking-tighter2 text-ink sm:text-[4.25rem]"
            >
              {site.name}
            </h1>
            <p className="animate-rise mt-5 text-[1.2rem] font-medium tracking-tightish text-ink sm:text-[1.4rem] [animation-delay:80ms]">
              {site.tagline}
            </p>
            <p className="animate-rise mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink-body sm:text-[1.1rem] [animation-delay:140ms]">
              Save links, notes, ideas, products, articles, videos, and more in
              one private place. Organize your saves, set reminders, and securely
              protect passwords without needing an account.
            </p>
            <div className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:200ms]">
              <Button href="/privacy/" variant="primary">
                Privacy Policy
              </Button>
              <Button href="/support/" variant="secondary">
                Get Support
              </Button>
            </div>
            <p className="animate-rise mt-8 text-sm text-ink-muted [animation-delay:260ms]">
              {site.slogan}
            </p>
          </div>
        </Container>
      </section>

      <FeatureGrid features={features} />
      <PrivacyHighlight />
    </div>
  );
}
