import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const holidays = require('../data/holidays.json');

import { parseDate, getToday, getSeason, getUpcomingDates } from '../utils/date.js';
import { matchesQuery } from '../utils/search.js';

type HolidayDate = {
  day: number;
  month: number;
  month_name: string;
  date_string: string;
};

type Holiday = {
  id: string;
  name: string;
  category: string;
  description: string;
  dates: HolidayDate[];
  date_note: string;
  traditions: string;
  preparation: string;
  ornament_type?: string | null;
};

const data = holidays as Holiday[];

export function getTodayHoliday(dateStr?: string): Holiday[] {
  const target = dateStr ? parseDate(dateStr) : getToday();
  if (!target) return [];
  return data.filter(h =>
    h.dates.some(d => d.day === target.day && d.month === target.month)
  );
}

export function getUpcomingHolidays(days: number = 7): Holiday[] {
  const upcoming = getUpcomingDates(days);
  const result: Holiday[] = [];
  const seen = new Set<string>();

  for (const date of upcoming) {
    for (const h of data) {
      if (!seen.has(h.id) && h.dates.some(d => d.day === date.day && d.month === date.month)) {
        result.push(h);
        seen.add(h.id);
      }
    }
  }
  return result;
}

export function getHolidayDetails(query: string): Holiday | null {
  const bySlug = data.find(h => h.id === query);
  if (bySlug) return bySlug;

  const byName = data.find(h => matchesQuery(h.name, query));
  if (byName) return byName;

  return null;
}

export function searchHolidays(query: string): Holiday[] {
  return data.filter(h =>
    matchesQuery(h.name, query) ||
    matchesQuery(h.description, query) ||
    matchesQuery(h.traditions, query)
  );
}

export function getSeasonHolidays(season: string): Holiday[] {
  const validSeason = season as 'winter' | 'spring' | 'summer' | 'autumn';
  return data.filter(h =>
    h.dates.some(d => getSeason(d.month) === validSeason)
  );
}
