"use client";

import { Check } from "lucide-react";

import { onboardingTopics } from "@/config/app";
import { cn } from "@/lib/utils";
import { TopicIcon } from "@/components/ui/Icon";

/** The "Pick Your Favorites" chips. */
export function TopicPicker({
  selected,
  onToggle,
  className,
}: {
  selected: string[];
  onToggle: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "no-scrollbar overflow-y-auto",
        // Fades the last row out instead of cutting it dead, matching the design.
        "[mask-image:linear-gradient(to_bottom,black_82%,transparent)]",
        className,
      )}
    >
      <div className="flex flex-wrap justify-center gap-2.5 px-4 pb-6">
        {onboardingTopics.map((topic) => {
          const isSelected = selected.includes(topic.id);
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onToggle(topic.id)}
              aria-pressed={isSelected}
              className={cn(
                "group flex items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] font-medium",
                "transition-all duration-300 ease-spring active:scale-95",
                isSelected
                  ? "border-transparent bg-brand-gradient-r text-white shadow-float"
                  : "border-line bg-card text-ink shadow-[0_2px_10px_-6px_rgba(14,17,34,0.35)] hover:-translate-y-0.5 hover:border-brand-200",
              )}
            >
              <span
                className="grid h-5 w-5 place-items-center"
                style={isSelected ? undefined : { color: topic.tint }}
              >
                {isSelected ? (
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                ) : (
                  <TopicIcon name={topic.icon} className="h-4.5 w-4.5" />
                )}
              </span>
              {topic.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
