"use client";

import { type FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChefHat } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "sign-in" | "sign-up";

export default function LoginPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    setIsSubmitting(true);
    try {
      const normalizedEmail = email.trim().toLowerCase();
      if (mode === "sign-up") {
        const { data, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password,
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

        <form onSubmit={handleSubmit} className="space-y-4">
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
