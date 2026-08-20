"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export function AmbientBackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Go back"
      className="absolute top-3 left-3 z-10 grid h-10 w-10 place-items-center rounded-full text-white/90 transition-colors hover:bg-white/10 lg:top-5 lg:left-5"
    >
      <ChevronLeft className="h-6 w-6" aria-hidden />
    </button>
  );
}
