import { describe, it, expect } from 'vitest';
import { parseDate, getToday, getSeason, isDateInRange, getUpcomingDates } from '../../src/utils/date.js';

describe('parseDate', () => {
  it('parses DD.MM string', () => {
    expect(parseDate('25.12')).toEqual({ day: 25, month: 12 });
  });
  it('returns null for invalid input', () => {
    expect(parseDate('abc')).toBeNull();
    expect(parseDate('32.13')).toBeNull();
  });
});

describe('getToday', () => {
  it('returns day and month', () => {
    const today = getToday();
    expect(today.day).toBeGreaterThanOrEqual(1);
    expect(today.day).toBeLessThanOrEqual(31);
    expect(today.month).toBeGreaterThanOrEqual(1);
    expect(today.month).toBeLessThanOrEqual(12);
  });
});

describe('getSeason', () => {
  it('returns winter for December', () => { expect(getSeason(12)).toBe('winter'); });
  it('returns winter for January', () => { expect(getSeason(1)).toBe('winter'); });
  it('returns spring for March', () => { expect(getSeason(3)).toBe('spring'); });
  it('returns summer for July', () => { expect(getSeason(7)).toBe('summer'); });
  it('returns autumn for October', () => { expect(getSeason(10)).toBe('autumn'); });
});

describe('isDateInRange', () => {
  it('returns true when date is within next N days', () => {
    const today = getToday();
    expect(isDateInRange(today.month, today.day, 7)).toBe(true);
  });
});

describe('getUpcomingDates', () => {
  it('returns array of {day, month} for next N days', () => {
    const dates = getUpcomingDates(3);
    expect(dates).toHaveLength(3);
    dates.forEach(d => {
      expect(d.day).toBeGreaterThanOrEqual(1);
      expect(d.month).toBeGreaterThanOrEqual(1);
    });
  });
});
