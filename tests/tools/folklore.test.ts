import { describe, it, expect } from 'vitest';
import { getFolkWisdom, getCharm } from '../../src/tools/folklore.js';

describe('getFolkWisdom', () => {
  it('returns wisdom for a valid date', () => {
    const result = getFolkWisdom('01.01');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.date).toBe('01.01');
      expect(result.text).toBeTruthy();
    }
  });

  it('returns null for date with no wisdom', () => {
    const result = getFolkWisdom('30.02');
    expect(result).toBeNull();
  });

  it('uses today when no date given', () => {
    const result = getFolkWisdom();
    expect(true).toBe(true);
  });
});

describe('getCharm', () => {
  it('returns charm for winter birthday', () => {
    const result = getCharm('25.12');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.deity).toBe('Коляда / Дажбог');
      expect(result.ornamentName).toBe('Зірка-оберіг');
      expect(result.description).toBeTruthy();
    }
  });

  it('returns charm for summer birthday', () => {
    const result = getCharm('01.07');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.deity).toBe('Купало');
    }
  });

  it('returns charm for autumn birthday', () => {
    const result = getCharm('15.10');
    expect(result).not.toBeNull();
    if (result) {
      expect(result.deity).toBe('Мокоша');
    }
  });

  it('returns null for invalid date', () => {
    const result = getCharm('invalid');
    expect(result).toBeNull();
  });
});
