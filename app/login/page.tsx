"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { currentUser } from "@/data/user";
import { useApp } from "@/components/providers/AppProvider";
import {
  AuthShell,
  AuthSwitch,
  TermsFooter,
} from "@/components/auth/AuthShell";
import { Field } from "@/components/auth/Field";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { signIn, showToast } = useApp();

  const [email, setEmail] = useState(params.get("email") ?? currentUser.email);
  const [password, setPassword] = useState("supersecret1");

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Enter your credentials to continue"
      showIcon={false}
      footer={<TermsFooter />}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          signIn();
          showToast(`Welcome back, ${currentUser.name.split(" ")[0]}`);
          router.push("/discover");
        }}
      >
        <Field
          id="email"
          label="Email address"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <Field
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          className="mt-4"
        />

        <div className="mt-2 text-right">
          <button
            type="button"
            onClick={() => showToast("Reset link sent")}
            className="text-[13.5px] text-ink-soft underline-offset-2 hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient-r text-[16px] font-semibold text-white shadow-float transition-transform duration-400 ease-spring hover:scale-[1.02] active:scale-[0.98]"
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

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-surface" />}>
      <LoginForm />
    </Suspense>
  );
}
