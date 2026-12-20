import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "neutral"
  | "olive"
  | "sage"
  | "peach"
  | "champagne"
  | "outline"
  | "success"
  | "warning"
  | "danger";

export type BadgeSize = "sm" | "md";

const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "ec-badge-neutral",
  olive: "ec-badge-olive",
  sage: "ec-badge-sage",
  peach: "ec-badge-peach",
  champagne: "ec-badge-champagne",
  outline: "ec-badge-outline",
  success: "ec-badge-success",
  warning: "ec-badge-warning",
  danger: "ec-badge-danger",
};

const BADGE_SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "ec-badge-sm",
  md: "ec-badge-md",
};

export interface BadgeStyleOptions {
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

/**
 * Composes ECOCRAFT badge class names.
 */
export function badgeClasses({
  variant = "neutral",
  size = "sm",
  className,
}: BadgeStyleOptions = {}): string {
  return cn(
    "ec-badge",
    BADGE_VARIANT_CLASSES[variant],
    BADGE_SIZE_CLASSES[size],
    className,
  );
}

export interface BadgeProps extends ComponentPropsWithRef<"span"> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

/**
 * Compact pill badge for status, material tags, and editorial labels.
 */
export function Badge({
  variant = "neutral",
  size = "sm",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={badgeClasses({ variant, size, className })}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-80"
        />
      ) : null}
      {children}
    </span>
  );
}
