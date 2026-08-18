import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * One horizontal rhythm for the whole app: edge-to-edge on a phone, a centred
 * column with wider gutters from tablet up.
 *
 * Horizontal rails break out of it with `-mx-5 px-5 lg:-mx-8 lg:px-8`.
 */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1400px] px-5 lg:px-8", className)}>
      {children}
    </div>
  );
}
