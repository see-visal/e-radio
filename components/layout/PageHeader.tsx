"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Sub-page title bar. On a phone it is the back chevron + centred title from
 * the design; the desktop layout already names the page in the top bar, so
 * only the optional actions survive there.
 */
export function PageHeader({
  title,
  actions,
  sticky = true,
  className,
}: {
  title: string;
  actions?: React.ReactNode;
  sticky?: boolean;
  className?: string;
}) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "z-20 border-b border-line bg-surface/90 backdrop-blur-xl lg:hidden",
        sticky && "sticky top-0",
        className,
      )}
    >
      <Container className="flex h-14 items-center gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="-ml-2 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-card"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>

        <h1 className="min-w-0 flex-1 truncate text-center text-[17px] font-bold text-ink">
          {title}
        </h1>

        <div className="flex h-9 min-w-9 shrink-0 items-center justify-end">
          {actions}
        </div>
      </Container>
    </div>
  );
}
