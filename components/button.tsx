import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink/90 focus-visible:ring-ink/40",
  secondary:
    "bg-paper text-ink border border-line-strong hover:border-ink/30 hover:bg-surface focus-visible:ring-ink/30",
  ghost:
    "bg-transparent text-ink-body hover:text-ink hover:bg-surface focus-visible:ring-ink/30",
};

const baseClass =
  "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[0.95rem] font-medium tracking-tightish transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

type ButtonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  href?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({
  variant = "primary",
  className,
  children,
  href,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(baseClass, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
