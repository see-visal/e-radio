"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { SplashScreen } from "@/components/splash/SplashScreen";
import { useApp } from "@/components/providers/AppProvider";

/**
 * Entry screen: splash first, then the onboarding flow on a first run, the
 * sign-in screens for a signed-out visitor, or straight to Discover.
 *
 * The gradient belongs to this page, not to either screen — both render over
 * it transparently, so it is the one thing on screen that never animates. On a
 * first run the two overlap: the onboarding mounts while the splash glyph is
 * still dissolving, and its sheet sweeps in over the same untouched backdrop.
 * Everywhere else the splash irises out on its own.
 */
export default function LaunchPage() {
  const router = useRouter();
  const { onboarded, signedIn, completeOnboarding } = useApp();

  const [splashVisible, setSplashVisible] = useState(true);
  /** Mounts the onboarding behind the splash so it has something to cut over. */
  const [cutting, setCutting] = useState(false);

  const handleSplashExitStart = useCallback(() => {
    if (!onboarded) setCutting(true);
  }, [onboarded]);

  const handleSplashDone = useCallback(() => {
    setSplashVisible(false);
    if (onboarded) router.replace(signedIn ? "/discover" : "/welcome");
  }, [onboarded, signedIn, router]);

  const handleFinish = useCallback(() => {
    completeOnboarding();
    router.push("/welcome");
  }, [completeOnboarding, router]);

  return (
    <div className="relative min-h-dvh bg-brand-stage">
      {(cutting || !splashVisible) && !onboarded && (
        <div className="relative z-50">
          <OnboardingFlow onFinish={handleFinish} />
        </div>
      )}

      {splashVisible && (
        <SplashScreen
          holdForCut={!onboarded}
          onExitStart={handleSplashExitStart}
          onDone={handleSplashDone}
        />
      )}
    </div>
  );
}
