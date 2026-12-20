import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "surface" | "muted" | "elevated" | "sage";

export type CardPadding = "none" | "sm" | "md" | "lg";

const CARD_VARIANT_CLASSES: Record<CardVariant, string> = {
  surface: "ec-card-surface",
  muted: "ec-card-muted",
  elevated: "ec-card-elevated",
  sage: "ec-card-sage",
};

const CARD_PADDING_CLASSES: Record<CardPadding, string> = {
  none: "ec-card-pad-none",
  sm: "ec-card-pad-sm",
  md: "ec-card-pad-md",
  lg: "ec-card-pad-lg",
};

export interface CardStyleOptions {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
}

/**
 * Composes ECOCRAFT card surface class names.
 */
export function cardClasses({
  variant = "surface",
  padding = "md",
  interactive = false,
  className,
}: CardStyleOptions = {}): string {
  return cn(
    "ec-card",
    CARD_VARIANT_CLASSES[variant],
    CARD_PADDING_CLASSES[padding],
    interactive && "ec-card-interactive",
    className,
  );
}

export interface CardProps extends ComponentPropsWithRef<"div"> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
}

/**
 * Reusable organic surface card container.
 */
export function Card({
  variant = "surface",
  padding = "md",
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cardClasses({ variant, padding, interactive, className })}
      {...props}
    />
  );
}

/**
 * Header slot for card metadata, titles, and concise descriptions.
 */
export function CardHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div className={cn("ec-card-header", className)} {...props} />;
}

/**
 * Uppercase olive eyebrow label inside a card header.
 */
export function CardEyebrow({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return <span className={cn("ec-eyebrow", className)} {...props} />;
}

/**
 * Editorial serif heading for a card.
 */
export function CardTitle({
  className,
  ...props
}: ComponentPropsWithRef<"h3">) {
  return <h3 className={cn("ec-card-title", className)} {...props} />;
}

/**
 * Muted supporting description for a card.
 */
export function CardDescription({
  className,
  ...props
}: ComponentPropsWithRef<"p">) {
  return <p className={cn("ec-card-description", className)} {...props} />;
}

/**
 * Body content container inside a card.
 */
export function CardContent({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div className={cn("ec-card-content", className)} {...props} />;
}

/**
 * Footer action row separated by a hairline organic divider.
 */
export function CardFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return <div className={cn("ec-card-footer", className)} {...props} />;
}
