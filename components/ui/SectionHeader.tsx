import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  subtitle,
  href,
  action = "See all",
  className,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  action?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        <h2 className="text-[17px] font-bold tracking-tight text-ink lg:text-[21px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 truncate text-[12px] text-ink-faint lg:text-[13px]">
            {subtitle}
          </p>
        )}
      </div>

      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-brand-600"
        >
          {action}
          <ChevronRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  );
}
