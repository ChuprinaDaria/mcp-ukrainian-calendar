export type DatePair = { day: number; month: number };

export function parseDate(input: string): DatePair | null {
  const match = input.match(/^(\d{1,2})\.(\d{1,2})$/);
  if (!match) return null;
  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { day, month };
}

export function getToday(): DatePair {
  const now = new Date();
  return { day: now.getDate(), month: now.getMonth() + 1 };
}

export function getSeason(month: number): 'winter' | 'spring' | 'summer' | 'autumn' {
  if ([12, 1, 2].includes(month)) return 'winter';
  if ([3, 4, 5].includes(month)) return 'spring';
  if ([6, 7, 8].includes(month)) return 'summer';
  return 'autumn';
}

function toDayOfYear(month: number, day: number): number {
  const d = new Date(2000, month - 1, day);
  const start = new Date(2000, 0, 1);
  return Math.floor((d.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function isDateInRange(month: number, day: number, days: number): boolean {
  const todayDoy = toDayOfYear(getToday().month, getToday().day);
  const targetDoy = toDayOfYear(month, day);
  let diff = targetDoy - todayDoy;
  if (diff < 0) diff += 366;
  return diff >= 0 && diff < days;
}

export function getUpcomingDates(days: number): DatePair[] {
  const result: DatePair[] = [];
  const now = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    result.push({ day: d.getDate(), month: d.getMonth() + 1 });
  }
  return result;
}

export function isInCharmRange(
  month: number, day: number,
  startMonth: number, startDay: number,
  endMonth: number, endDay: number
): boolean {
  const doy = toDayOfYear(month, day);
  const startDoy = toDayOfYear(startMonth, startDay);
  const endDoy = toDayOfYear(endMonth, endDay);
  if (startDoy <= endDoy) {
    return doy >= startDoy && doy <= endDoy;
  }
  return doy >= startDoy || doy <= endDoy;
}
