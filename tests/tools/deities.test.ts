import { describe, it, expect } from 'vitest';
import { getDeity, searchDeities } from '../../src/tools/deities.js';

describe('getDeity', () => {
  it('finds deity by slug', () => {
    const result = getDeity('перун');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.name).toBe('ПЕРУН');
    }
  });

  it('finds deity by name substring', () => {
    const result = getDeity('Мокоша');
    expect(result).not.toBeNull();
  });

  it('returns null for unknown deity', () => {
    const result = getDeity('xyznonexistent');
    expect(result).toBeNull();
  });
});

describe('searchDeities', () => {
  it('finds deities by query', () => {
    const result = searchDeities('бог');
    expect(result.length).toBeGreaterThan(0);
  });

  it('filters by group', () => {
    const result = searchDeities('', 'supreme');
    expect(result.length).toBeGreaterThan(0);
    result.forEach(d => {
      expect(d.group).toBe('supreme');
    });
  });

  it('combines query and group filter', () => {
    const all = searchDeities('', 'warrior');
    const filtered = searchDeities('Перун', 'warrior');
    expect(filtered.length).toBeLessThanOrEqual(all.length);
  });

  it('returns empty for nonsense query', () => {
    const result = searchDeities('xyznonexistent');
    expect(result).toHaveLength(0);
  });
});
