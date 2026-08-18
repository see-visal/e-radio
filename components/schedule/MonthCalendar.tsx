"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import { datesWithEvents } from "@/data/schedule";
import { cn, monthMatrix, monthName, shortMonths, shortWeekdays } from "@/lib/utils";

/**
 * Month grid with a collapsible month strip above it, matching the two
 * calendar states in the design.
 */
export function MonthCalendar({
  cursor,
  onCursorChange,
  selected,
  onSelect,
  today,
  onToday,
}: {
  cursor: { year: number; month: number };
  onCursorChange: (next: { year: number; month: number }) => void;
  selected: string;
  onSelect: (iso: string) => void;
  today: string;
  onToday: () => void;
}) {
  const [stripOpen, setStripOpen] = useState(false);
  const cells = monthMatrix(cursor.year, cursor.month);
  const marked = datesWithEvents(cursor.year, cursor.month);

  return (
    <div className="animate-fade-up">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStripOpen((v) => !v)}
          aria-expanded={stripOpen}
          className="flex items-center gap-1.5 text-[20px] font-bold text-ink transition-colors hover:text-brand-600"
        >
          {monthName(cursor.month)}
          {stripOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden />
          )}
        </button>

        <button
          type="button"
          onClick={onToday}
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-[12.5px] font-semibold text-white transition-transform duration-300 active:scale-95"
        >
          Today
        </button>
      </div>

      {stripOpen && (
        <div className="no-scrollbar -mx-1 mt-3 flex animate-fade-down gap-1 overflow-x-auto px-1">
          {shortMonths.map((label, index) => {
            const active = index === cursor.month;
            return (
              <button
                key={label}
                type="button"
                onClick={() => onCursorChange({ ...cursor, month: index })}
                aria-pressed={active}
                className={cn(
                  "shrink-0 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-300",
                  active
                    ? "bg-line text-ink"
                    : "text-ink-faint hover:bg-surface hover:text-ink-soft",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
        {shortWeekdays.map((day) => (
          <span key={day} className="text-[12px] font-semibold text-ink-faint">
            {day}
          </span>
        ))}

        {cells.map((cell, index) => {
          const isSelected = cell.iso === selected;
          const isToday = cell.iso === today;
          return (
            <button
              key={`${cell.iso}-${index}`}
              type="button"
              onClick={() => onSelect(cell.iso)}
              aria-pressed={isSelected}
              className={cn(
                "relative mx-auto mt-1 grid h-9 w-9 place-items-center rounded-xl text-[13.5px] transition-all duration-300 ease-spring",
                cell.outside && "text-ink-faint/50",
                !cell.outside && !isSelected && !isToday && "text-ink hover:bg-surface",
                isToday && !isSelected && "bg-line text-ink",
                isSelected && "bg-brand-600 font-semibold text-white shadow-float",
              )}
            >
              {cell.day}
              {marked.has(cell.iso) && !isSelected && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-brand-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
