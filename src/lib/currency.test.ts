import { describe, it, expect } from 'vitest';
import { convertToINR, getMultiplier, isValidUnit, normalizeFinancialValue, convertToINRSafe } from './currency';

describe('currency normalization', () => {
  describe('getMultiplier', () => {
    it('returns 1 for rupees', () => {
      expect(getMultiplier('rupees')).toBe(1);
    });

    it('returns 100000 for lakhs', () => {
      expect(getMultiplier('lakhs')).toBe(100000);
    });

    it('returns 10000000 for crores', () => {
      expect(getMultiplier('crores')).toBe(10000000);
    });

    it('throws for unknown unit', () => {
      expect(() => getMultiplier('unknown' as any)).toThrow('Unknown currency unit');
    });
  });

  describe('isValidUnit', () => {
    it('returns true for rupees', () => {
      expect(isValidUnit('rupees')).toBe(true);
    });

    it('returns true for lakhs', () => {
      expect(isValidUnit('lakhs')).toBe(true);
    });

    it('returns true for crores', () => {
      expect(isValidUnit('crores')).toBe(true);
    });

    it('returns false for unknown units', () => {
      expect(isValidUnit('unknown')).toBe(false);
      expect(isValidUnit(123)).toBe(false);
      expect(isValidUnit(null)).toBe(false);
    });
  });

  describe('convertToINR', () => {
    it('converts rupees to INR (1:1 ratio)', () => {
      const result = convertToINR(1840000, 'rupees');
      expect(result.normalized).toBe(1840000);
      expect(result.unit).toBe('rupees');
      expect(result.multiplier).toBe(1);
    });

    it('converts lakhs to INR (multiply by 100000)', () => {
      const result = convertToINR(96.4, 'lakhs');
      expect(result.normalized).toBe(9640000);
      expect(result.unit).toBe('lakhs');
      expect(result.multiplier).toBe(100000);
    });

    it('converts crores to INR (multiply by 10000000)', () => {
      const result = convertToINR(6.38, 'crores');
      expect(result.normalized).toBe(63800000);
      expect(result.unit).toBe('crores');
      expect(result.multiplier).toBe(10000000);
    });

    it('handles decimal values in lakhs', () => {
      const result = convertToINR(214.7, 'lakhs');
      expect(result.normalized).toBe(21470000);
    });

    it('handles decimal values in crores', () => {
      const result = convertToINR(0.54, 'crores');
      expect(result.normalized).toBe(5400000);
    });

    it('throws for non-numeric amounts', () => {
      expect(() => convertToINR('96.4' as any, 'lakhs')).toThrow('Amount must be a number');
      expect(() => convertToINR(null as any, 'lakhs')).toThrow('Amount must be a number');
    });

    it('throws for invalid units', () => {
      expect(() => convertToINR(96.4, 'invalid' as any)).toThrow('Invalid currency unit');
      expect(() => convertToINR(96.4, null as any)).toThrow('Invalid currency unit');
    });
  });

  describe('convertToINRSafe', () => {
    it('returns result for valid conversions', () => {
      const result = convertToINRSafe(96.4, 'lakhs');
      expect(result).not.toBeNull();
      expect(result?.normalized).toBe(9640000);
    });

    it('returns null for invalid amounts', () => {
      expect(convertToINRSafe('96.4' as any, 'lakhs')).toBeNull();
      expect(convertToINRSafe(null as any, 'lakhs')).toBeNull();
    });

    it('returns null for invalid units', () => {
      expect(convertToINRSafe(96.4, 'invalid' as any)).toBeNull();
      expect(convertToINRSafe(96.4, null as any)).toBeNull();
    });
  });

  describe('normalizeFinancialValue', () => {
    it('converts amount with valid unit', () => {
      const result = normalizeFinancialValue(96.4, 'lakhs');
      expect(result).toBe(9640000);
    });

    it('returns amount as-is when unit is null', () => {
      const result = normalizeFinancialValue(1840000, null);
      expect(result).toBe(1840000);
    });

    it('returns amount as-is when unit is undefined', () => {
      const result = normalizeFinancialValue(1840000, undefined);
      expect(result).toBe(1840000);
    });

    it('returns null for non-numeric values', () => {
      expect(normalizeFinancialValue('96.4' as any, 'lakhs')).toBeNull();
      expect(normalizeFinancialValue(null, 'lakhs')).toBeNull();
      expect(normalizeFinancialValue(undefined, 'lakhs')).toBeNull();
    });

    it('returns null for invalid units', () => {
      expect(normalizeFinancialValue(96.4, 'invalid' as any)).toBeNull();
    });

    it('handles zero values', () => {
      expect(normalizeFinancialValue(0, 'lakhs')).toBe(0);
      expect(normalizeFinancialValue(0, null)).toBe(0);
    });

    it('handles negative values', () => {
      expect(normalizeFinancialValue(-310000, 'rupees')).toBe(-310000);
      expect(normalizeFinancialValue(-22.6, 'lakhs')).toBe(-2260000);
    });
  });
});
