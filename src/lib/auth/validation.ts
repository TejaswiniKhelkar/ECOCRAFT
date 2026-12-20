import {
  isSelfRegisterRole,
  type SelfRegisterRole,
  type UserRole,
} from "./roles";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export type LoginFieldErrors = Partial<Record<keyof LoginValues, string>>;
export type RegisterFieldErrors = Partial<Record<keyof RegisterValues, string>>;

export interface AuthActionState<TFieldErrors> {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: TFieldErrors;
  values?: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Normalizes an email address for consistent lookup and storage.
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Validates login credentials and returns field-level error messages.
 */
export function validateLoginInput(input: LoginValues): {
  valid: boolean;
  email: string;
  password: string;
  fieldErrors: LoginFieldErrors;
} {
  const email = normalizeEmail(input.email);
  const password = input.password;
  const fieldErrors: LoginFieldErrors = {};

  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!password) {
    fieldErrors.password = "Please enter your password.";
  } else if (password.length > 128) {
    fieldErrors.password = "Password must be 128 characters or fewer.";
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    email,
    password,
    fieldErrors,
  };
}

/**
 * Validates registration fields including allowed self-service account roles.
 */
export function validateRegisterInput(input: RegisterValues): {
  valid: boolean;
  name: string;
  email: string;
  password: string;
  role: SelfRegisterRole;
  fieldErrors: RegisterFieldErrors;
} {
  const name = input.name.trim();
  const email = normalizeEmail(input.email);
  const password = input.password;
  const rawRole = input.role?.trim();
  const fieldErrors: RegisterFieldErrors = {};

  if (!name) {
    fieldErrors.name = "Please enter your full name.";
  } else if (name.length < 2) {
    fieldErrors.name = "Name must be at least 2 characters long.";
  } else if (name.length > 80) {
    fieldErrors.name = "Name must be 80 characters or fewer.";
  }

  if (!email) {
    fieldErrors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!password) {
    fieldErrors.password = "Please create a password.";
  } else if (password.length < 8) {
    fieldErrors.password = "Password must be at least 8 characters long.";
  } else if (password.length > 128) {
    fieldErrors.password = "Password must be 128 characters or fewer.";
  } else if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    fieldErrors.password =
      "Password must include at least one letter and one number.";
  }

  let role: SelfRegisterRole = "USER";
  if (rawRole) {
    if (isSelfRegisterRole(rawRole)) {
      role = rawRole;
    } else {
      fieldErrors.role = "Please select a valid account role.";
    }
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    name,
    email,
    password,
    role,
    fieldErrors,
  };
}
