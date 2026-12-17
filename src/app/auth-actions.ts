
"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const SITE_URL =
  process.env.NODE_ENV === "production"
    ? "https://careerdex.in"
    : "http://localhost:3000";

// EMAIL/PASSWORD LOGIN
export async function signIn(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/");
}

// EMAIL/PASSWORD SIGNUP
export async function signUp(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
    options: {
      data: {
        full_name: String(formData.get("full_name")),
      },
    },
  });

  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/login?message=Check+your+email+to+confirm+your+account");
}

// GOOGLE OAUTH
async function googleOAuth(errorPath: "/login" | "/signup") {
  const supabase = await createClient();
  const cookieStore = await cookies();

  // Permanent production domain
  const callbackUrl = `${SITE_URL}/auth/callback`;

  // Remember where the user started authentication
  cookieStore.set("careerdex_oauth_error_path", errorPath, {
    httpOnly: true,
    sameSite: "lax",
    secure: SITE_URL.startsWith("https://"),
    path: "/auth/callback",
    maxAge: 10 * 60,
  });

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: callbackUrl,
    },
  });

  if (error) {
    cookieStore.delete("careerdex_oauth_error_path");

    console.error("Google OAuth error:", error.message);

    const message =
      error.message.toLowerCase().includes("unsupported provider") ||
      error.message.toLowerCase().includes("provider is not enabled")
        ? "Google sign-in is not enabled in Supabase."
        : "Google sign-in could not be started. Please try again.";

    redirect(`${errorPath}?error=${encodeURIComponent(message)}`);
  }

  if (data.url) {
    redirect(data.url);
  }

  cookieStore.delete("careerdex_oauth_error_path");

  redirect(
    `${errorPath}?error=${encodeURIComponent(
      "Google sign-in could not be started. Please try again."
    )}`
  );
}

// GOOGLE LOGIN
export async function signInWithGoogle() {
  await googleOAuth("/login");
}

// GOOGLE SIGNUP
export async function signUpWithGoogle() {
  await googleOAuth("/signup");
}

// PASSWORD RESET
export async function resetPassword(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(
    String(formData.get("email")),
    {
      redirectTo: `${SITE_URL}/auth/callback?next=/settings`,
    }
  );

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/login?message=Password+reset+link+sent");
}
