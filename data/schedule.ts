import type { ScheduleEvent } from "@/types";

/**
 * The Schedule tab works off a fixed Monday-start week in June 2027 (7 June is
 * a real Monday) so the timeline, month grid and "Today" always have content.
 */
export const SCHEDULE_TODAY = "2027-06-07";

export const scheduleEvents: ScheduleEvent[] = [
  // --- Monday 7 June ---
  { id: "s1", title: "Morning News", category: "News & Politics", date: "2027-06-07", start: "6:00 AM", end: "9:00 AM", cover: ["#f59e0b", "#1e3a8a"], pattern: "beam" },
  { id: "s2", title: "Cloud Infrastructure Workshop", category: "AWS Innovation Center", date: "2027-06-07", start: "7:00 PM", end: "10:00 PM", cover: ["#0891b2", "#164e63"], pattern: "grid", venue: "AWS Innovation Center" },
  { id: "s3", title: "Banteay Meanchey Temple Tour", category: "Events, Architecture", date: "2027-06-07", start: "9:00 PM", end: "9:45 PM", cover: ["#65a30d", "#365314"], pattern: "waves" },
  { id: "s4", title: "Japan develops 'humanoid' care robots", category: "Entertainment news, events", date: "2027-06-07", start: "10:00 AM", end: "11:00 AM", cover: ["#334155", "#0f172a"], pattern: "dots" },
  { id: "s5", title: "Three eating habits that shorten your day", category: "Health and beauty", date: "2027-06-07", start: "11:00 AM", end: "12:00 PM", cover: ["#0d9488", "#134e4a"], pattern: "rings" },
  { id: "s6", title: "Director of Odyssey: strong movie, no notes", category: "Movies and music", date: "2027-06-07", start: "12:35 AM", end: "1:00 AM", cover: ["#1e1b4b", "#4c1d95"], pattern: "beam", venue: "Moscone Center, San Francisco" },
  { id: "s7", title: "Madam Pech Chanmony on the loom", category: "Culture, tradition", date: "2027-06-07", start: "1:00 PM", end: "2:00 PM", cover: ["#b91c1c", "#7c2d12"], pattern: "grid" },

  // --- Tuesday 8 June ---
  { id: "s8", title: "NBC: Cambodia expects steady growth", category: "Economy", date: "2027-06-08", start: "5:00 AM", end: "7:00 AM", cover: ["#0e7490", "#134e4a"], pattern: "grid" },
  { id: "s9", title: "Three institutions join the innovation fund", category: "New businesses and innovation", date: "2027-06-08", start: "9:00 AM", end: "6:00 PM", cover: ["#1e40af", "#312e81"], pattern: "rings" },
  { id: "s10", title: "AMRO predicts ASEAN recovery by autumn", category: "Events, Economy", date: "2027-06-08", start: "3:00 PM", end: "4:00 PM", cover: ["#0369a1", "#082f49"], pattern: "beam" },
  { id: "s11", title: "China calls on US to resume trade talks", category: "New businesses and innovation", date: "2027-06-08", start: "4:00 PM", end: "6:00 PM", cover: ["#dc2626", "#7f1d1d"], pattern: "dots" },

  // --- Wednesday 9 – Sunday 13 June ---
  { id: "s12", title: "Study Lab: exam season special", category: "Education report", date: "2027-06-09", start: "9:00 AM", end: "10:30 AM", cover: ["#047857", "#065f46"], pattern: "rings" },
  { id: "s13", title: "Tech Frontier live from the expo", category: "Technology news", date: "2027-06-09", start: "11:00 AM", end: "12:00 PM", cover: ["#0891b2", "#1e1b4b"], pattern: "grid" },
  { id: "s14", title: "Evening Drive request hour", category: "Music, Talk", date: "2027-06-10", start: "5:00 PM", end: "7:00 PM", cover: ["#0f172a", "#f97316"], pattern: "beam" },
  { id: "s15", title: "Next.js Developer Conference", category: "Technology", date: "2027-06-11", start: "10:00 AM", end: "6:00 PM", cover: ["#111827", "#334155"], pattern: "grid", venue: "Vercel HQ Auditorium" },
  { id: "s16", title: "Cloud Infrastructure Workshop", category: "AWS Innovation Center", date: "2027-06-11", start: "2:00 AM", end: "4:00 AM", cover: ["#0891b2", "#164e63"], pattern: "rings", venue: "AWS Innovation Center" },
  { id: "s17", title: "Wellness Hour: sleep clinic", category: "Health and beauty", date: "2027-06-12", start: "10:00 AM", end: "11:00 AM", cover: ["#059669", "#14b8a6"], pattern: "waves" },
  { id: "s18", title: "Night Signal: listener stories", category: "Talk, Stories", date: "2027-06-13", start: "10:00 PM", end: "1:00 AM", cover: ["#4c1d95", "#0f172a"], pattern: "dots" },

  // --- July, for the month picker ---
  { id: "s19", title: "AI & Machine Learning Summit 2027", category: "Technology", date: "2027-07-19", start: "9:00 AM", end: "6:00 PM", cover: ["#4338ca", "#1e1b4b"], pattern: "grid", venue: "Vercel HQ Auditorium" },
  { id: "s20", title: "Director of Odyssey: strong movie, no notes", category: "Movies and music", date: "2027-07-19", start: "2:00 AM", end: "4:00 AM", cover: ["#1e1b4b", "#4c1d95"], pattern: "beam", venue: "Moscone Center, San Francisco" },
  { id: "s21", title: "Music Mix summer takeover", category: "Music", date: "2027-07-04", start: "12:00 PM", end: "6:00 PM", cover: ["#db2777", "#4338ca"], pattern: "waves" },
];

export function eventsOnDate(date: string): ScheduleEvent[] {
  return scheduleEvents.filter((e) => e.date === date);
}

export function datesWithEvents(year: number, month: number): Set<string> {
  const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
  return new Set(
    scheduleEvents.filter((e) => e.date.startsWith(prefix)).map((e) => e.date),
  );
}

/** Minutes past midnight, for sorting "5:00 AM" style times. */
export function minutesOf(time: string): number {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(time.trim());
  if (!match) return 0;
  let hours = Number(match[1]) % 12;
  const mins = Number(match[2]);
  const suffix = match[3]?.toUpperCase();
  if (suffix === "PM") hours += 12;
  if (!suffix) hours = Number(match[1]);
  return hours * 60 + mins;
}
