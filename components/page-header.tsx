import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("pt-14 sm:pt-20", className)}>
      <Container className="max-w-reading">
        {eyebrow ? (
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 font-display text-[2.6rem] leading-[1.05] tracking-tighter2 text-ink sm:text-[3.4rem]">
          {title}
        </h1>
        {meta ? <div className="mt-4 text-[0.95rem] text-ink-muted">{meta}</div> : null}
        {description ? (
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-body sm:text-[1.1rem]">
            {description}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
