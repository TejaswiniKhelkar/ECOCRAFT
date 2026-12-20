"use server";

import { redirect } from "next/navigation";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { sanitizeRedirectPath } from "@/lib/auth/roles";
import { clearSession, createSession } from "@/lib/auth/session";
import {
  createUser,
  findUserByEmail,
  toPublicUser,
} from "@/lib/auth/user-store";
import {
  validateLoginInput,
  validateRegisterInput,
  type AuthActionState,
  type LoginFieldErrors,
  type RegisterFieldErrors,
} from "@/lib/auth/validation";

const DUMMY_SCRYPT_HASH = `scrypt$00000000000000000000000000000000$${"0".repeat(128)}`;

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Registers a new ECOCRAFT account with server-side role and field validation.
 */
export async function registerAction(
  _prevState: AuthActionState<RegisterFieldErrors>,
  formData: FormData,
): Promise<AuthActionState<RegisterFieldErrors>> {
  const rawName = getFormString(formData, "name");
  const rawEmail = getFormString(formData, "email");
  const rawPassword = getFormString(formData, "password");
  const rawRole = getFormString(formData, "role") || "USER";
  const redirectTo = sanitizeRedirectPath(
    getFormString(formData, "redirectTo"),
    "/dashboard",
  );

  const validation = validateRegisterInput({
    name: rawName,
    email: rawEmail,
    password: rawPassword,
    role: rawRole,
  });

  if (!validation.valid) {
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors: validation.fieldErrors,
      values: {
        name: rawName.trim(),
        email: rawEmail.trim(),
        role: rawRole,
      },
    };
  }

  const existingUser = await findUserByEmail(validation.email);
  if (existingUser) {
    return {
      status: "error",
      message: "We could not create your account with that email.",
      fieldErrors: {
        email: "An account with this email already exists.",
      },
      values: {
        name: validation.name,
        email: validation.email,
        role: validation.role,
      },
    };
  }

  const passwordHash = await hashPassword(validation.password);

  let createdUser;
  try {
    createdUser = await createUser({
      name: validation.name,
      email: validation.email,
      passwordHash,
      role: validation.role,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "DUPLICATE_EMAIL") {
      return {
        status: "error",
        message: "We could not create your account with that email.",
        fieldErrors: {
          email: "An account with this email already exists.",
        },
        values: {
          name: validation.name,
          email: validation.email,
          role: validation.role,
        },
      };
    }

    return {
      status: "error",
      message:
        "Something went wrong while creating your account. Please try again.",
      values: {
        name: validation.name,
        email: validation.email,
        role: validation.role,
      },
    };
  }

  await createSession(toPublicUser(createdUser));
  redirect(redirectTo);
}

/**
 * Authenticates an existing ECOCRAFT user with constant-time password verification.
 */
export async function loginAction(
  _prevState: AuthActionState<LoginFieldErrors>,
  formData: FormData,
): Promise<AuthActionState<LoginFieldErrors>> {
  const rawEmail = getFormString(formData, "email");
  const rawPassword = getFormString(formData, "password");
  const redirectTo = sanitizeRedirectPath(
    getFormString(formData, "redirectTo"),
    "/dashboard",
  );

  const validation = validateLoginInput({
    email: rawEmail,
    password: rawPassword,
  });

  if (!validation.valid) {
    return {
      status: "error",
      message: "Please enter a valid email and password.",
      fieldErrors: validation.fieldErrors,
      values: {
        email: rawEmail.trim(),
      },
    };
  }

  const user = await findUserByEmail(validation.email);
  const hashToCheck = user?.passwordHash ?? DUMMY_SCRYPT_HASH;
  const isValidPassword = await verifyPassword(validation.password, hashToCheck);

  if (!user || !isValidPassword) {
    return {
      status: "error",
      message: "Invalid email or password. Please check your credentials.",
      values: {
        email: validation.email,
      },
    };
  }

  await createSession(toPublicUser(user));
  redirect(redirectTo);
}

/**
 * Clears the current session cookie and redirects to the sign-in page.
 */
export async function logoutAction(): Promise<void> {
  await clearSession();
  redirect("/login?loggedOut=1");
}
