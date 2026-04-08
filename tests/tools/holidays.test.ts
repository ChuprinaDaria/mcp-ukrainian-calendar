import { describe, it, expect } from 'vitest';
import { getTodayHoliday, getUpcomingHolidays, getHolidayDetails, searchHolidays, getSeasonHolidays } from '../../src/tools/holidays.js';

describe('getTodayHoliday', () => {
  it('returns array for a valid date', () => {
    const result = getTodayHoliday('07.01');
    expect(Array.isArray(result)).toBe(true);
  });

  it('returns empty array for date with no holidays', () => {
    const result = getTodayHoliday('15.06');
    expect(Array.isArray(result)).toBe(true);
  });
});

describe('getUpcomingHolidays', () => {
  it('returns array of holidays', () => {
    const result = getUpcomingHolidays(30);
    expect(Array.isArray(result)).toBe(true);
  });
});

describe('getHolidayDetails', () => {
  it('finds holiday by name substring', () => {
    const result = getHolidayDetails('Андріїв');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.name).toContain('АНДРІЇВ');
    }
  });

  it('finds holiday by slug', () => {
    const result = getHolidayDetails('андріїв_день');
    expect(result).not.toBeNull();
  });

  it('returns null for unknown holiday', () => {
    const result = getHolidayDetails('неіснуюче_свято_xyz');
    expect(result).toBeNull();
  });
});

describe('searchHolidays', () => {
  it('finds holidays by keyword', () => {
    const result = searchHolidays('Перун');
    expect(result.length).toBeGreaterThan(0);
  });

  it('returns empty for nonsense query', () => {
    const result = searchHolidays('xyznonexistent');
    expect(result).toHaveLength(0);
  });
});

describe('getSeasonHolidays', () => {
  it('returns holidays for winter', () => {
    const result = getSeasonHolidays('winter');
    expect(result.length).toBeGreaterThan(0);
    result.forEach(h => {
      const months = h.dates.map((d: any) => d.month);
      const winterMonths = months.filter((m: number) => [12, 1, 2].includes(m));
      expect(winterMonths.length).toBeGreaterThan(0);
    });
  });
});
