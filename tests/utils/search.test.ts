import { describe, it, expect } from 'vitest';
import { matchesQuery } from '../../src/utils/search.js';

describe('matchesQuery', () => {
  it('matches case-insensitive Ukrainian text', () => {
    expect(matchesQuery('Перун', 'перун')).toBe(true);
  });
  it('matches partial text', () => {
    expect(matchesQuery('День Перуна — свято громовержця', 'перун')).toBe(true);
  });
  it('returns false for no match', () => {
    expect(matchesQuery('Купало', 'перун')).toBe(false);
  });
  it('handles empty query', () => {
    expect(matchesQuery('something', '')).toBe(true);
  });
});
