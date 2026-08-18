import Link from "next/link";

import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-brand-gradient px-8 text-center text-white">
      <span
        className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-white/15 blur-3xl animate-drift"
        aria-hidden
      />

      <div className="relative">
        <LogoMark animated className="mx-auto w-28 animate-pop-in text-white" />

        <p className="mt-8 animate-fade-up text-[56px] leading-none font-bold tracking-tight">
          404
        </p>
        <h1
          className="mt-2 animate-fade-up text-[20px] font-semibold"
          style={{ animationDelay: "90ms" }}
        >
          This frequency is off air
        </h1>
        <p
          className="mx-auto mt-2 max-w-[17rem] animate-fade-up text-[14px] leading-6 text-white/75"
          style={{ animationDelay: "160ms" }}
        >
          The station you were looking for moved, or never existed on this dial.
        </p>

        <Link
          href="/discover"
          className="mt-7 inline-block animate-pop-in rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-600 shadow-[0_18px_40px_-18px_rgba(6,10,40,0.7)] transition-transform duration-300 hover:scale-[1.03] active:scale-95"
          style={{ animationDelay: "240ms" }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
