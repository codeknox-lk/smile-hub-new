import { closedDates, openingSchedule } from "@/data/site";

/** The clinic's current date and time, whatever time zone the visitor is in. */
export function clinicNow() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Colombo" }));
}

const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hoursFor = (date: Date) =>
  closedDates.includes(isoDate(date)) ? undefined : openingSchedule.find((s) => s.days.includes(date.getDay()));
const clock = (hour: number) => `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;

export function getOpenStatus(now = clinicNow()) {
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = hoursFor(now);
  if (today && hour >= today.open && hour < today.close) return { isOpen: true, text: `Open until ${clock(today.close)}` };
  if (today && hour < today.open) return { isOpen: false, text: `Opens today at ${clock(today.open)}` };
  for (let ahead = 1; ahead <= 14; ahead++) {
    const next = new Date(now);
    next.setDate(now.getDate() + ahead);
    const hours = hoursFor(next);
    if (hours) {
      const day = ahead === 1 ? "tomorrow" : next.toLocaleDateString("en-GB", { weekday: "long" });
      return { isOpen: false, text: `Opens ${day} at ${clock(hours.open)}` };
    }
  }
  return { isOpen: false, text: "See hours below" };
}

export type BookingDay = { key: string; weekday: string; date: string; label: string; slots: string[] };

/** Open days in the next two and a half weeks, with one-hour arrival windows. Requests only: nothing is reserved. */
export function getBookingDays(now = clinicNow(), count = 10): BookingDay[] {
  const days: BookingDay[] = [];
  for (let ahead = 0; ahead < 28 && days.length < count; ahead++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead);
    const hours = hoursFor(date);
    if (!hours) continue;
    const slots: string[] = [];
    for (let h = hours.open; h < hours.close; h++) {
      if (ahead === 0 && h <= now.getHours()) continue;
      slots.push(`${clock(h)} to ${clock(h + 1)}`);
    }
    if (!slots.length) continue;
    days.push({
      key: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
      weekday: ahead === 0 ? "Today" : ahead === 1 ? "Tomorrow" : date.toLocaleDateString("en-GB", { weekday: "short" }),
      date: date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      label: date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
      slots
    });
  }
  return days;
}
