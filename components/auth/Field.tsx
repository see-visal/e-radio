"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";

/** Labelled input matching the design's pill fields. */
export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  className,
}: {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && revealed ? "text" : type;

  return (
    <div className={cn("animate-fade-up", className)}>
      <label
        htmlFor={id}
        className="mb-2 block text-[14px] font-semibold text-ink"
      >
        {label}
      </label>

      <div className="flex h-14 items-center gap-3 rounded-full bg-card px-5 ring-1 ring-line transition-shadow duration-400 focus-within:ring-2 focus-within:ring-brand-400">
        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? "Hide password" : "Show password"}
            aria-pressed={revealed}
            className="shrink-0 text-ink-faint transition-colors hover:text-ink"
          >
            {revealed ? (
              <Eye className="h-4.5 w-4.5" aria-hidden />
            ) : (
              <EyeOff className="h-4.5 w-4.5" aria-hidden />
            )}
          </button>
        )}

        <input
          id={id}
          type={inputType}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-faint"
        />
      </div>
    </div>
  );
}
