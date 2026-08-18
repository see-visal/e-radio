import { cn } from "@/lib/utils";

/** Pill-style pagination: the active dot stretches into a bar. */
export function Dots({
  count,
  active,
  onSelect,
  tone = "light",
}: {
  count: number;
  active: number;
  onSelect?: (index: number) => void;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === active;
        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect?.(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={isActive}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500 ease-out-expo",
              isActive ? "w-7" : "w-1.5",
              tone === "light"
                ? isActive
                  ? "bg-white"
                  : "bg-white/45"
                : isActive
                  ? "bg-brand-600"
                  : "bg-line",
            )}
          />
        );
      })}
    </div>
  );
}
