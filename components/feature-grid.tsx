import { Container } from "@/components/container";
import type { Feature } from "@/lib/features";

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-line py-16 sm:py-20"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="features-heading"
            className="font-display text-[1.9rem] tracking-tightish text-ink sm:text-[2.25rem]"
          >
            What you can do
          </h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-body">
            Simple tools for keeping things organized — without an account.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.id}
              className="rounded-2xl border border-line bg-paper p-5 sm:p-6"
            >
              <h3 className="text-[1.02rem] font-semibold tracking-tightish text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-body">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
