"use client";

import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import {
  AuthShell,
  AuthSwitch,
  TermsFooter,
} from "@/components/auth/AuthShell";
import {
  AppleGlyph,
  FacebookGlyph,
  GoogleGlyph,
} from "@/components/auth/BrandIcons";

const providers = [
  { id: "google", label: "Continue with Google", Glyph: GoogleGlyph },
  { id: "facebook", label: "Continue with Facebook", Glyph: FacebookGlyph },
  { id: "apple", label: "Continue reading with Apple", Glyph: AppleGlyph },
];

export default function WelcomePage() {
  const router = useRouter();
  const { showToast } = useApp();

  const continueWith = (label: string) => {
    showToast(`${label} — continue to sign in`);
    router.push("/signin");
  };

  return (
    <AuthShell
      title="Welcome"
      subtitle="Enter your credentials to continue"
      footer={<TermsFooter boxed />}
    >
      <div className="flex flex-col gap-3">
        {providers.map(({ id, label, Glyph }, index) => (
          <button
            key={id}
            type="button"
            onClick={() => continueWith(label)}
            style={{ animationDelay: `${140 + index * 70}ms` }}
            className={cn(
              "flex h-14 w-full animate-fade-up items-center justify-center gap-3 rounded-full bg-card px-6",
              "text-[15px] font-bold text-ink shadow-card ring-1 ring-line",
              "transition-transform duration-400 ease-spring hover:-translate-y-0.5 active:scale-[0.98]",
            )}
          >
            <Glyph className="h-5 w-5 shrink-0" />
            {label}
          </button>
        ))}
      </div>

      <AuthSwitch
        prompt="Don't have an account?"
        actionLabel="Sign up"
        href="/signin"
      />
    </AuthShell>
  );
}
