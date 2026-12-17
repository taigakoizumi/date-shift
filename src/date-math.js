const MS_PER_DAY = 86400000;

const WEEKDAYS = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  ja: ["日", "月", "火", "水", "木", "金", "土"],
  zh: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
  de: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  ru: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
};

export function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year, month) {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

export function parseIsoDate(str) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || "").trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return null;
  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) return null;
  return { year, month, day };
}

export function formatIsoDate(date) {
  const y = String(date.year).padStart(4, "0");
  const m = String(date.month).padStart(2, "0");
  const d = String(date.day).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function toEpochDay(date) {
  return Math.floor(Date.UTC(date.year, date.month - 1, date.day) / MS_PER_DAY);
}

export function fromEpochDay(epochDay) {
  const dt = new Date(epochDay * MS_PER_DAY);
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

export function compareDates(a, b) {
  return toEpochDay(a) - toEpochDay(b);
}

export function diffDays(fromDate, toDate) {
  return toEpochDay(toDate) - toEpochDay(fromDate);
}

export function addDays(date, days) {
  return fromEpochDay(toEpochDay(date) + Math.trunc(days));
}

export function addMonths(date, months) {
  const totalMonths = date.year * 12 + (date.month - 1) + Math.trunc(months);
  const year = Math.floor(totalMonths / 12);
  const month = ((totalMonths % 12) + 12) % 12 + 1;
  const day = Math.min(date.day, daysInMonth(year, month));
  return { year, month, day };
}

export function getDayOfWeek(date) {
  const dt = new Date(Date.UTC(date.year, date.month - 1, date.day));
  return dt.getUTCDay(); // 0=Sun .. 6=Sat
}

export function isWeekend(date) {
  const dow = getDayOfWeek(date);
  return dow === 0 || dow === 6;
}

export function rollOffWeekend(date, direction = 1) {
  const dow = getDayOfWeek(date);
  if (dow !== 0 && dow !== 6) {
    return { date, adjusted: false };
  }
  if (direction < 0) {
    // Roll back to Friday
    const back = dow === 6 ? -1 : -2;
    return { date: addDays(date, back), adjusted: true };
  }
  // Roll forward to Monday
  const fwd = dow === 6 ? 2 : 1;
  return { date: addDays(date, fwd), adjusted: true };
}

export function addBusinessDays(date, businessDays) {
  const steps = Math.trunc(businessDays);
  if (steps === 0) {
    return date;
  }
  const dir = steps > 0 ? 1 : -1;
  let remaining = Math.abs(steps);
  let cursor = date;
  while (remaining > 0) {
    cursor = addDays(cursor, dir);
    if (!isWeekend(cursor)) {
      remaining -= 1;
    }
  }
  return cursor;
}

export function diffBusinessDays(fromDate, toDate) {
  const total = diffDays(fromDate, toDate);
  if (total === 0) return 0;
  const dir = total > 0 ? 1 : -1;
  let cursor = fromDate;
  let count = 0;
  const limit = Math.abs(total);
  for (let i = 0; i < limit; i += 1) {
    cursor = addDays(cursor, dir);
    if (!isWeekend(cursor)) {
      count += dir;
    }
  }
  return count;
}

export function getWeekdayShort(date, locale = "en") {
  const names = WEEKDAYS[locale] || WEEKDAYS.en;
  return names[getDayOfWeek(date)];
}

export function getTodayLocalDate(now = new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function getNextMonday(fromDate) {
  const dow = getDayOfWeek(fromDate);
  const delta = dow === 1 ? 7 : (8 - dow) % 7;
  return addDays(fromDate, delta);
}
