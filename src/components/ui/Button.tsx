import type { ButtonHTMLAttributes, ReactNode } from "react";
import { TransitionLink } from "@/components/layout/TransitionLink";

type Variant = "primary" | "ghost";
type Size = "md" | "sm";

const sizes: Record<Size, string> = {
  md: "px-7 py-3.5 text-[0.9375rem]",
  sm: "px-5 py-2.5 text-[0.8125rem]",
};

const classes = (variant: Variant, size: Size, extra = "") => `btn btn--${variant} ${sizes[size]} ${extra}`.trim();

function Arrow() {
  return (
    <svg className="btn__arrow relative" width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

/** A link styled as a button. Uses the page transition for internal addresses. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: Common & { href: string; "aria-label"?: string }) {
  return (
    <TransitionLink href={href} className={classes(variant, size, className)} {...rest}>
      <span className="relative">{children}</span>
      {arrow && <Arrow />}
    </TransitionLink>
  );
}

/** A real <button>, for forms and actions. */
export function Button({
  variant = "primary",
  size = "md",
  arrow = true,
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, className)} {...rest}>
      <span className="relative">{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
