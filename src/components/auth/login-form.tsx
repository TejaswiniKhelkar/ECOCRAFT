"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useState, type FormEvent } from "react";
import { loginAction } from "@/app/actions/auth";
import { Button, Input } from "@/components/ui";
import { sanitizeRedirectPath } from "@/lib/auth/roles";
import {
  validateLoginInput,
  type AuthActionState,
  type LoginFieldErrors,
} from "@/lib/auth/validation";
import { PasswordInput } from "./password-input";

const INITIAL_STATE: AuthActionState<LoginFieldErrors> = {
  status: "idle",
};

/**
 * Accessible login form with client and server-side validation.
 */
export function LoginForm() {
  const searchParams = useSearchParams();
  const redirectTo = sanitizeRedirectPath(
    searchParams.get("redirect"),
    "/dashboard",
  );
  const isLoggedOut = searchParams.get("loggedOut") === "1";
  const hasProtectedRedirect = searchParams.has("redirect");

  const [state, formAction, isPending] = useActionState(
    loginAction,
    INITIAL_STATE,
  );
  const [clientErrors, setClientErrors] = useState<LoginFieldErrors | null>(
    null,
  );

  const errors: LoginFieldErrors = clientErrors ?? state.fieldErrors ?? {};
  const bannerMessage =
    clientErrors && Object.keys(clientErrors).length > 0
      ? "Please fix the highlighted fields to sign in."
      : state.status === "error"
        ? state.message
        : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const validation = validateLoginInput({ email, password });
    if (!validation.valid) {
      event.preventDefault();
      setClientErrors(validation.fieldErrors);
      return;
    }

    setClientErrors(null);
  };

  const clearFieldError = (field: keyof LoginFieldErrors) => {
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
      ) : isLoggedOut ? (
        <div
          role="status"
          className="rounded-lg border border-sage bg-success-soft px-4 py-3 text-sm font-medium text-deep-olive"
        >
          You have been signed out safely.
        </div>
      ) : hasProtectedRedirect ? (
        <div
          role="status"
          className="rounded-lg border border-champagne/60 bg-champagne-50 px-4 py-3 text-sm font-medium text-charcoal"
        >
          Please sign in to continue to the requested page.
        </div>
      ) : null}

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
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password}
        onChange={() => clearFieldError("password")}
        required
      />

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isPending}
        >
          {isPending ? "Signing in..." : "Sign in"}
        </Button>
      </div>
    </form>
  );
}
