import { format, parseISO, addDays } from "date-fns";

/** Date helpers. All dates are handled as plain "YYYY-MM-DD" strings. */

export function toDateKey(date) {
  return format(date, "yyyy-MM-dd");
}

export function todayKey() {
  return toDateKey(new Date());
}

export function shiftDate(dateKey, days) {
  return toDateKey(addDays(parseISO(dateKey), days));
}

export function formatLongDate(dateKey) {
  return format(parseISO(dateKey), "EEEE, MMMM d, yyyy");
}

export function formatShortDate(dateKey) {
  return format(parseISO(dateKey), "MMM d, yyyy");
}

export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
