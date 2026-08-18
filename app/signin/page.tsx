"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { currentUser } from "@/data/user";
import { useApp } from "@/components/providers/AppProvider";
import { AuthShell, AuthSwitch } from "@/components/auth/AuthShell";
import { GoogleGlyph } from "@/components/auth/BrandIcons";
import { Field } from "@/components/auth/Field";

export default function SignInPage() {
  const router = useRouter();
  const { signIn, showToast } = useApp();
  const [email, setEmail] = useState(currentUser.email);

  return (
    <AuthShell title="Sign in" subtitle="Log in to your account">
      <button
        type="button"
        onClick={() => {
          signIn();
          showToast("Signed in — Google");
          router.push("/discover");
        }}
        className="flex h-14 w-full animate-fade-up items-center justify-center gap-3 rounded-full bg-card px-6 text-[15px] font-bold text-ink ring-1 ring-line transition-transform duration-400 ease-spring hover:-translate-y-0.5 active:scale-[0.98]"
        style={{ animationDelay: "140ms" }}
      >
        <GoogleGlyph className="h-5 w-5 shrink-0" />
        Continue with Google
      </button>

      <div className="my-6 flex items-center gap-3 text-[13px] text-ink-faint">
        <span className="h-px flex-1 bg-line" aria-hidden />
        Or continue with:
        <span className="h-px flex-1 bg-line" aria-hidden />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          router.push(`/login?email=${encodeURIComponent(email)}`);
        }}
      >
        <Field
          id="email"
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <button
          type="submit"
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient-r text-[16px] font-semibold text-white shadow-float transition-transform duration-400 ease-spring hover:scale-[1.02] active:scale-[0.98]"
        >
          Login
          <ArrowRight className="h-4.5 w-4.5" aria-hidden />
        </button>
      </form>

      <AuthSwitch
        prompt="Don't have an account?"
        actionLabel="Sign up"
        href="/welcome"
      />
    </AuthShell>
  );
}
