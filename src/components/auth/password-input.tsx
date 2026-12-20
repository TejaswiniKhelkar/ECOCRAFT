"use client";

import { useId, useState, type ComponentPropsWithRef } from "react";
import { inputClasses, type InputSize } from "@/components/ui";
import { cn } from "@/lib/cn";

export interface PasswordInputProps
  extends Omit<ComponentPropsWithRef<"input">, "type"> {
  label?: string;
  hint?: string;
  error?: string;
  inputSize?: InputSize;
  containerClassName?: string;
}

/**
 * Accessible password input with an integrated show/hide visibility toggle.
 */
export function PasswordInput({
  id,
  label = "Password",
  hint,
  error,
  inputSize = "md",
  className,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);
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

      <div className="relative flex items-center">
        <input
          id={inputId}
          type={isVisible ? "text" : "password"}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
          className={inputClasses({
            inputSize,
            className: cn("pr-11", className),
          })}
          {...props}
        />

        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-sage/45 hover:text-deep-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-olive"
        >
          {isVisible ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
            >
              <path
                d="M3.5 3.5L20.5 20.5"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
              <path
                d="M10.6 5.2C11.05 5.07 11.52 5 12 5C16.8 5 20.4 9.2 21.5 12C21.02 13.22 20.18 14.56 19.04 15.7M14.12 14.12C13.57 14.66 12.82 15 12 15C10.34 15 9 13.66 9 12C9 11.18 9.34 10.43 9.88 9.88M6.6 6.6C4.73 7.95 3.3 9.95 2.5 12C3.6 14.8 7.2 19 12 19C13.85 19 15.52 18.38 16.92 17.4"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4.5 w-4.5"
            >
              <path
                d="M2.5 12C3.6 9.2 7.2 5 12 5C16.8 5 20.4 9.2 21.5 12C20.4 14.8 16.8 19 12 19C7.2 19 3.6 14.8 2.5 12Z"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                stroke="currentColor"
                strokeWidth="1.65"
              />
            </svg>
          )}
        </button>
      </div>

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
