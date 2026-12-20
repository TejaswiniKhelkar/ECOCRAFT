"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState, type FormEvent } from "react";
import { registerAction } from "@/app/actions/auth";
import { Button, Input } from "@/components/ui";
import {
  isSelfRegisterRole,
  ROLE_META,
  sanitizeRedirectPath,
  SELF_REGISTER_ROLES,
  type SelfRegisterRole,
} from "@/lib/auth/roles";
import {
  validateRegisterInput,
  type AuthActionState,
  type RegisterFieldErrors,
} from "@/lib/auth/validation";
import { cn } from "@/lib/cn";
import { PasswordInput } from "./password-input";

const INITIAL_STATE: AuthActionState<RegisterFieldErrors> = {
  status: "idle",
};

/**
 * Accessible registration form with role selection, name, email, and password validation.
 */
export function RegisterForm() {
  const searchParams = useSearchParams();
  const redirectTo = sanitizeRedirectPath(
    searchParams.get("redirect"),
    "/dashboard",
  );

  const [state, formAction, isPending] = useActionState(
    registerAction,
    INITIAL_STATE,
  );
  const [clientErrors, setClientErrors] = useState<RegisterFieldErrors | null>(
    null,
  );
  const [selectedRole, setSelectedRole] = useState<SelfRegisterRole>(() =>
    isSelfRegisterRole(state.values?.role) ? state.values.role : "USER",
  );

  const errors: RegisterFieldErrors = clientErrors ?? state.fieldErrors ?? {};
  const bannerMessage =
    clientErrors && Object.keys(clientErrors).length > 0
      ? "Please review the highlighted fields to continue."
      : state.status === "error"
        ? state.message
        : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const role = String(formData.get("role") ?? selectedRole);

    const validation = validateRegisterInput({ name, email, password, role });
    if (!validation.valid) {
      event.preventDefault();
      setClientErrors(validation.fieldErrors);
      return;
    }

    setClientErrors(null);
  };

  const clearFieldError = (field: keyof RegisterFieldErrors) => {
    if (!clientErrors?.[field]) {
      return;
    }
    setClientErrors((prev) => {
      if (!prev) {
        return null;
      }
      const next = { ...prev };
      delete next[field];
      return Object.keys(next).length > 0 ? next : null;
    });
  };

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="redirectTo" value={redirectTo} />

      {bannerMessage ? (
        <div
          role="alert"
          className="rounded-lg border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          {bannerMessage}
        </div>
      ) : null}

      <Input
        name="name"
        type="text"
        label="Full name"
        placeholder="Avery Reed"
        autoComplete="name"
        defaultValue={state.values?.name ?? ""}
        error={errors.name}
        onChange={() => clearFieldError("name")}
        required
      />

      <Input
        name="email"
        type="email"
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        defaultValue={state.values?.email ?? ""}
        error={errors.email}
        onChange={() => clearFieldError("email")}
        required
      />

      <PasswordInput
        name="password"
        label="Password"
        placeholder="Create a secure password"
        autoComplete="new-password"
        hint="Use at least 8 characters with at least one letter and one number."
        error={errors.password}
        onChange={() => clearFieldError("password")}
        required
      />

      <fieldset className="space-y-2.5">
        <legend className="ec-label">Choose your ECOCRAFT role</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {SELF_REGISTER_ROLES.map((role) => {
            const meta = ROLE_META[role];
            const isSelected = selectedRole === role;
            return (
              <label
                key={role}
                className={cn(
                  "flex cursor-pointer flex-col gap-1 rounded-lg border p-3 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-deep-olive",
                  isSelected
                    ? "border-olive bg-sage/35 shadow-xs"
                    : "border-border bg-surface hover:border-olive/60 hover:bg-sage/15",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-charcoal">
                    {meta.shortLabel}
                  </span>
                  <input
                    type="radio"
                    name="role"
                    value={role}
                    checked={isSelected}
                    onChange={() => {
                      setSelectedRole(role);
                      clearFieldError("role");
                    }}
                    className="h-4 w-4 accent-olive"
                  />
                </div>
                <span className="text-xs leading-snug text-ink-muted">
                  {meta.description}
                </span>
              </label>
            );
          })}
        </div>
        {errors.role ? (
          <p className="ec-field-error">{errors.role}</p>
        ) : null}
      </fieldset>

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isPending}
        >
          {isPending ? "Creating account..." : "Create account"}
        </Button>
      </div>
    </form>
  );
}
