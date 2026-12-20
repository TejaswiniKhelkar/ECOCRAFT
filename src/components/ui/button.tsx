import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export type ButtonShape = "pill" | "rounded";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "ec-btn-primary",
  secondary: "ec-btn-secondary",
  outline: "ec-btn-outline",
  ghost: "ec-btn-ghost",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "ec-btn-sm",
  md: "ec-btn-md",
  lg: "ec-btn-lg",
  icon: "ec-btn-icon",
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
  pill: "ec-btn-pill",
  rounded: "ec-btn-rounded",
};

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Composes ECOCRAFT button class names for `<button>` or anchor elements.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  shape = "pill",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "ec-btn",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    SHAPE_CLASSES[shape],
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
}

/**
 * Reusable organic minimal button primitive with accessible contrast and focus states.
 */
export function Button({
  variant = "primary",
  size = "md",
  shape = "pill",
  fullWidth = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, shape, fullWidth, className })}
      {...props}
    />
  );
}
