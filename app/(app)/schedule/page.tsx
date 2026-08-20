"use client";

import { useMemo, useState } from "react";
import { CalendarDays, CalendarRange, ListTree } from "lucide-react";

import { SCHEDULE_TODAY, minutesOf, scheduleEvents } from "@/data/schedule";
import {
  cn,
  formatDayHeading,
  formatLongDate,
  parseISODate,
  stagger,
  toISODate,
  weekOf,
} from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Container } from "@/components/layout/Container";
import { MonthCalendar } from "@/components/schedule/MonthCalendar";
import { Artwork } from "@/components/ui/Artwork";
import { SegmentedTabs } from "@/components/ui/Controls";
import { Equalizer } from "@/components/ui/Equalizer";
import { MoreMenu } from "@/components/ui/Menu";
import type { ScheduleEvent } from "@/types";

type View = "timeline" | "calendar";

export default function SchedulePage() {
  const { t, showToast, toggleReminder, hasReminder } = useApp();
  const { current, isPlaying } = usePlayer();

  const [view, setView] = useState<View>("timeline");
  const [selected, setSelected] = useState(SCHEDULE_TODAY);
  const [cursor, setCursor] = useState(() => {
    const { year, month } = parseISODate(SCHEDULE_TODAY);
    return { year, month };
  });

  const week = useMemo(() => weekOf(selected), [selected]);

  const byTime = (a: ScheduleEvent, b: ScheduleEvent) =>
    minutesOf(a.start) - minutesOf(b.start);

  const todays = useMemo(
    () => scheduleEvents.filter((e) => e.date === selected).sort(byTime),
    [selected],
  );
  const upcoming = useMemo(
    () =>
      scheduleEvents
        .filter((e) => e.date > selected)
        .sort((a, b) => (a.date === b.date ? byTime(a, b) : a.date.localeCompare(b.date)))
        .slice(0, 6),
    [selected],
  );

  const goToday = () => {
    setSelected(SCHEDULE_TODAY);
    const { year, month } = parseISODate(SCHEDULE_TODAY);
    setCursor({ year, month });
  };

  const changeMonth = (next: { year: number; month: number }) => {
    const { day } = parseISODate(selected);
    const daysInMonth = new Date(
      Date.UTC(next.year, next.month + 1, 0),
    ).getUTCDate();
    setCursor(next);
    setSelected(toISODate(next.year, next.month, Math.min(day, daysInMonth)));
  };

  const eventMenu = (event: ScheduleEvent) => [
    {
      id: "remind",
      label: hasReminder(event.id) ? "Reminder off" : t("remindMe"),
      onSelect: () => {
        toggleReminder(event.id);
        if (!hasReminder(event.id)) {
          showToast("Reminder Set", {
            label: "Undo",
            onAction: () => toggleReminder(event.id),
          });
        }
      },
    },
    {
      id: "share",
      label: t("copyLink"),
      onSelect: () => showToast("Link Copied"),
    },
  ];

  return (
    <div>
      <Container className="pt-6 lg:pt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="animate-fade-down text-[26px] font-bold tracking-tight text-ink lg:hidden">
            {t("schedule")}
          </h1>

          <SegmentedTabs
            options={[
              { id: "timeline", label: "Timeline", icon: <ListTree className="h-4 w-4" /> },
              { id: "calendar", label: "Calendar", icon: <CalendarRange className="h-4 w-4" /> },
            ]}
            value={view}
            onChange={setView}
            className="w-full shrink-0 sm:ml-auto sm:w-56"
          />
        </div>
      </Container>

      {view === "timeline" ? (
        <>
          {/* ---- Week strip ---- */}
          <Container className="pt-4">
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {week.map((day) => {
                const active = day.iso === selected;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelected(day.iso)}
                    aria-pressed={active}
                    className={cn(
                      "flex flex-col items-center gap-0.5 rounded-2xl py-2 transition-all duration-300 ease-spring active:scale-95",
                      active
                        ? "bg-brand-600 text-white shadow-float"
                        : "bg-card text-ink-soft ring-1 ring-line hover:-translate-y-0.5",
                    )}
                  >
                    <span className="text-[11px] font-medium opacity-80">
                      {day.label}
                    </span>
                    <span className="text-[15px] font-bold">{day.day}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
                <CalendarDays className="h-4 w-4 text-ink-faint" aria-hidden />
                {formatLongDate(selected)}
              </p>
              <button
                type="button"
                onClick={goToday}
                className="rounded-lg bg-brand-600 px-3 py-1.5 text-[12.5px] font-semibold text-white transition-transform duration-300 active:scale-95"
              >
                {t("today")}
              </button>
            </div>
          </Container>

          {/* ---- Timeline ---- */}
          <Container className="pt-4">
            {todays.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-line bg-card px-5 py-10 text-center text-[14px] text-ink-faint">
                Nothing scheduled for this day.
              </p>
            ) : (
              <ol className="lg:grid lg:grid-cols-2 lg:gap-x-8 2xl:grid-cols-3">
                {todays.map((event, index) => (
                  <TimelineRow
                    key={event.id}
                    event={event}
                    index={index}
                    playing={current?.title === event.title && isPlaying}
                    menu={eventMenu(event)}
                  />
                ))}
              </ol>
            )}

            {upcoming.length > 0 && (
              <>
                <div className="my-5 flex justify-center">
                  <span className="rounded-lg bg-line px-3 py-1 text-[12px] font-semibold text-ink-soft">
                    {t("upcoming")}
                  </span>
                </div>
                <ol className="lg:grid lg:grid-cols-2 lg:gap-x-8 2xl:grid-cols-3">
                  {upcoming.map((event, index) => (
                    <TimelineRow
                      key={event.id}
                      event={event}
                      index={index}
                      muted
                      menu={eventMenu(event)}
                    />
                  ))}
                </ol>
              </>
            )}
          </Container>
        </>
      ) : (
        /* ---- Calendar ---- */
        <Container className="pt-4 lg:pt-8">
          <div className="mx-auto max-w-3xl">
              <MonthCalendar
                cursor={cursor}
                onCursorChange={changeMonth}
                selected={selected}
                onSelect={setSelected}
                today={SCHEDULE_TODAY}
                onToday={goToday}
              />

            <div className="mt-8 rounded-t-[2.75rem] bg-card px-5 pt-8 pb-10 ring-1 ring-line sm:px-8">
              <p className="text-[19px] font-bold text-ink">
                {formatDayHeading(selected)}
              </p>

              {todays.length === 0 ? (
                <p className="mt-5 text-[15px] text-ink-faint">
                  No events on this day.
                </p>
              ) : (
                <ul className="mt-5 divide-y divide-line/70">
                  {todays.map((event, index) => (
                    <li
                      key={event.id}
                      className="flex animate-fade-up gap-4 py-5 first:pt-0 last:pb-0"
                      style={{ animationDelay: stagger(index) }}
                    >
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#5a83ef]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[18px] font-semibold text-ink">
                          {event.title}
                        </span>
                        <span className="mt-1 block truncate text-[16px] text-ink-faint">
                          {event.venue ?? event.category}
                        </span>
                        <span className="mt-1.5 block text-[16px] text-ink-soft">
                          {event.start} - {event.end}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Container>
      )}
    </div>
  );
}

function TimelineRow({
  event,
  index,
  playing = false,
  muted = false,
  menu,
}: {
  event: ScheduleEvent;
  index: number;
  playing?: boolean;
  muted?: boolean;
  menu: { id: string; label: string; onSelect?: () => void }[];
}) {
  return (
    <li
      className="flex animate-fade-up gap-3"
      style={{ animationDelay: stagger(index) }}
    >
      <div className="w-16 shrink-0 pt-3 text-right">
        <span
          className={cn(
            "text-[11.5px] leading-tight font-medium",
            playing ? "text-brand-600" : "text-ink-faint",
          )}
        >
          {event.start}
        </span>
      </div>

      {/* Rail */}
      <div className="relative flex w-3 shrink-0 justify-center">
        <span className="absolute inset-y-0 w-px bg-line" aria-hidden />
        <span
          className={cn(
            "relative mt-4 h-2 w-2 rounded-full ring-4 ring-surface",
            playing ? "bg-brand-600" : muted ? "bg-line" : "bg-ink-faint/60",
          )}
          aria-hidden
        />
      </div>

      <div
        className={cn(
          "mb-2 flex min-w-0 flex-1 items-center gap-3 rounded-2xl p-2 transition-colors duration-300",
          playing ? "bg-brand-50" : "hover:bg-card",
          muted && "opacity-70",
        )}
      >
        <Artwork
          gradient={event.cover}
          pattern={event.pattern}
          seed={event.id}
          rounded="rounded-xl"
          className="h-12 w-12 shrink-0"
        />

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 truncate text-[14px] font-semibold text-ink">
            <span className="truncate">{event.title}</span>
            {playing && <Equalizer bars={4} className="h-3 shrink-0 text-brand-600" />}
          </p>
          <p className="truncate text-[11.5px] text-ink-faint">
            {event.venue ?? event.category}
          </p>
          <p className="text-[11.5px] text-ink-soft">
            {event.start} - {event.end}
          </p>
        </div>

        <MoreMenu items={menu} />
      </div>
    </li>
  );
}
