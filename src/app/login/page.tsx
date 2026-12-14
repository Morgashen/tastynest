"use client";

import { Suspense, type FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChefHat, Globe2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "sign-in" | "sign-up";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5">
          <p role="status" className="text-sm text-[#777d70]">
            Loading sign-in...
          </p>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackError = searchParams.get("error") === "oauth-callback";
  const supabase = useMemo(() => createClient(), []);
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(() =>
    callbackError
      ? "Google sign-in could not be completed. Please try again."
      : null,
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (callbackError) router.replace("/login", { scroll: false });
  }, [callbackError, router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!supabase) {
      setErrorMessage(
        "Authentication is not configured. Add your Supabase URL and publishable key to .env.local.",
      );
      return;
    }

    if (mode === "sign-up" && !name.trim()) {
      setErrorMessage("Enter your name to create an account.");
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      if (mode === "sign-up") {
        const fullName = name.trim();
        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
          options: { data: { full_name: fullName } },
        });

        if (error) {
          setErrorMessage(error.message);
        } else if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setSuccessMessage(
            "Account created. Check your email to confirm your address, then sign in.",
          );
          setMode("sign-in");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

        if (error) {
          setErrorMessage(error.message);
        } else {
          router.replace("/");
          router.refresh();
        }
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Authentication could not be completed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!supabase) {
      setErrorMessage(
        "Authentication is not configured. Add your Supabase URL and publishable key to .env.local.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMessage(error.message);
        setIsSubmitting(false);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Google sign-in could not be started. Please try again.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5 py-12">
      <section className="w-full max-w-[440px] rounded-[26px] border border-[#e5e4dc] bg-white p-7 shadow-[0_18px_50px_rgba(65,74,58,0.08)] sm:p-9">
        <Link href="/" className="mb-9 inline-flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8eee3] text-[#4f6845]">
            <ChefHat size={21} strokeWidth={1.8} />
          </span>
          <span
            className="text-[25px] font-semibold tracking-tight text-[#263327]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            tastynest
          </span>
        </Link>

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9a9f93]">
          Your kitchen, your plan
        </p>
        <h1
          className="mb-2 text-[34px] font-semibold text-[#30382f]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {mode === "sign-in" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mb-7 text-sm leading-6 text-[#777d70]">
          Sign in to save and manage your weekly meal plan.
        </p>

        {!supabase && (
          <p
            role="status"
            className="mb-5 rounded-xl bg-[#f3efe5] p-3 text-sm leading-6 text-[#6f685c]"
          >
            To enable accounts, copy .env.example to .env.local and add your
            Supabase project URL and publishable key.
          </p>
        )}

        {errorMessage && (
          <p
            role="alert"
            className="mb-5 rounded-xl bg-[#f8e9e6] p-3 text-sm leading-6 text-[#8e4d43]"
          >
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p
            role="status"
            className="mb-5 rounded-xl bg-[#edf1e9] p-3 text-sm leading-6 text-[#52634b]"
          >
            {successMessage}
          </p>
        )}

        <button
          type="button"
          onClick={() => void handleGoogleSignIn()}
          disabled={!supabase || isSubmitting}
          className="mb-5 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#dedfd6] bg-white text-sm font-bold text-[#3d443a] transition hover:bg-[#f8f8f5] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Globe2 size={17} />
          {isSubmitting ? "Opening Google..." : "Continue with Google"}
        </button>
        <div className="mb-5 flex items-center gap-3 text-xs text-[#9a9f93]">
          <span aria-hidden="true" className="h-px flex-1 bg-[#e5e4dc]" />
          <span>or continue with email</span>
          <span aria-hidden="true" className="h-px flex-1 bg-[#e5e4dc]" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "sign-up" && (
            <div>
              <label
                htmlFor="full-name"
                className="mb-1.5 block text-sm font-semibold text-[#4d5548]"
              >
                Name
              </label>
              <input
                id="full-name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-12 w-full rounded-xl border border-[#dedfd6] px-4 text-sm outline-none transition focus:border-[#809176]"
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-[#4d5548]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#dedfd6] px-4 text-sm outline-none transition focus:border-[#809176]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-[#4d5548]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={
                mode === "sign-in" ? "current-password" : "new-password"
              }
              required
              minLength={mode === "sign-up" ? 8 : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-12 w-full rounded-xl border border-[#dedfd6] px-4 text-sm outline-none transition focus:border-[#809176]"
              placeholder={
                mode === "sign-up" ? "At least 8 characters" : "Your password"
              }
            />
          </div>
          <button
            type="submit"
            disabled={!supabase || isSubmitting}
            className="mt-2 flex h-12 w-full items-center justify-center rounded-full bg-[#526b49] text-sm font-bold text-white transition hover:bg-[#455d3e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Please wait..."
              : mode === "sign-in"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#777d70]">
          {mode === "sign-in" ? "New to Tastynest?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode((current) =>
                current === "sign-in" ? "sign-up" : "sign-in",
              );
              setErrorMessage(null);
              setSuccessMessage(null);
            }}
            className="font-semibold text-[#526b49] underline underline-offset-2"
          >
            {mode === "sign-in" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <Link
          href="/"
          className="mt-5 block text-center text-sm font-medium text-[#92978c] hover:text-[#526b49]"
        >
          Back to recipes
        </Link>
      </section>
    </main>
  );
}
