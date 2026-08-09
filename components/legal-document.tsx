import { Container } from "@/components/container";
import type { ContentSection } from "@/lib/privacy-content";

function SectionBlock({
  number,
  section,
}: {
  number: string;
  section: ContentSection;
}) {
  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-t border-line pt-10 sm:pt-12"
    >
      <div className="flex items-baseline gap-4">
        <span
          className="font-display text-lg leading-none text-ink-faint tabular-nums"
          aria-hidden="true"
        >
          {number}
        </span>
        <h2 className="text-[1.3rem] font-semibold tracking-tightish text-ink sm:text-[1.5rem]">
          {section.heading}
        </h2>
      </div>
      <div className="mt-5 space-y-4 text-[1.02rem] leading-relaxed text-ink-body">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {section.bullets ? (
          <ul className="space-y-2.5 pt-1">
            {section.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span
                  className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-ink-faint"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function LegalDocument({
  sections,
}: {
  sections: ContentSection[];
}) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <Container className="max-w-reading pb-20 sm:pb-24">
      <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
        {sections.map((section, index) => (
          <SectionBlock
            key={section.id}
            number={pad(index + 1)}
            section={section}
          />
        ))}
      </div>
    </Container>
  );
}
