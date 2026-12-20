import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/lib/cn";

export type InputSize = "sm" | "md" | "lg";

const INPUT_SIZE_CLASSES: Record<InputSize, string> = {
  sm: "ec-input-sm",
  md: "ec-input-md",
  lg: "ec-input-lg",
};

export interface InputStyleOptions {
  inputSize?: InputSize;
  className?: string;
}

/**
 * Composes ECOCRAFT input control class names.
 */
export function inputClasses({
  inputSize = "md",
  className,
}: InputStyleOptions = {}): string {
  return cn("ec-input", INPUT_SIZE_CLASSES[inputSize], className);
}

export interface InputProps extends ComponentPropsWithRef<"input"> {
  label?: string;
  hint?: string;
  error?: string;
  inputSize?: InputSize;
  containerClassName?: string;
}

/**
 * Accessible form input primitive with optional label, hint, and error state.
 */
export function Input({
  id,
  label,
  hint,
  error,
  inputSize = "md",
  className,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined, hint ? hintId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const isInvalid = Boolean(error) || Boolean(ariaInvalid);

  return (
    <div className={cn("ec-field", containerClassName)}>
      {label ? (
        <label htmlFor={inputId} className="ec-label">
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
        className={inputClasses({ inputSize, className })}
        {...props}
      />

      {error ? (
        <p id={errorId} className="ec-field-error">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="ec-field-hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
