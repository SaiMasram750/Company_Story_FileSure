import { describe, it, expect } from 'vitest';
import { normalizeDate, normalizeDateSafe, isValidDate } from './normalizeDates';

describe('date normalization', () => {
  describe('normalizeDate', () => {
    describe('ISO 8601 format (YYYY-MM-DD)', () => {
      it('returns ISO date unchanged', () => {
        const result = normalizeDate('2017-10-28');
        expect(result.normalized).toBe('2017-10-28');
        expect(result.format).toBe('iso');
      });

      it('handles various dates', () => {
        const result = normalizeDate('2024-01-01');
        expect(result.normalized).toBe('2024-01-01');
        expect(result.format).toBe('iso');
      });

      it('handles leap year dates', () => {
        const result = normalizeDate('2024-02-29');
        expect(result.normalized).toBe('2024-02-29');
      });
    });

    describe('DD/MM/YYYY format', () => {
      it('converts DD/MM/YYYY to ISO', () => {
        const result = normalizeDate('29/10/2019');
        expect(result.normalized).toBe('2019-10-29');
        expect(result.format).toBe('dd/mm/yyyy');
      });

      it('handles single digit days and months with leading zeros', () => {
        const result = normalizeDate('01/03/2020');
        expect(result.normalized).toBe('2020-03-01');
      });

      it('handles double digit days and months', () => {
        const result = normalizeDate('15/12/2021');
        expect(result.normalized).toBe('2021-12-15');
      });

      it('handles leap year February 29th', () => {
        const result = normalizeDate('29/02/2020');
        expect(result.normalized).toBe('2020-02-29');
      });

      it('handles end-of-month dates', () => {
        const result = normalizeDate('31/12/2023');
        expect(result.normalized).toBe('2023-12-31');
      });
    });

    describe('error cases', () => {
      it('throws for non-string input', () => {
        expect(() => normalizeDate(2017 as any)).toThrow('Date must be a string');
        expect(() => normalizeDate(null as any)).toThrow('Date must be a string');
        expect(() => normalizeDate(undefined as any)).toThrow('Date must be a string');
      });

      it('throws for invalid ISO dates', () => {
        expect(() => normalizeDate('2017-13-01')).toThrow('Invalid date format');
        expect(() => normalizeDate('2017-02-30')).toThrow('Invalid date format');
        expect(() => normalizeDate('2019-02-29')).toThrow('Invalid date format'); // Not a leap year
      });

      it('throws for invalid DD/MM/YYYY dates', () => {
        expect(() => normalizeDate('32/01/2020')).toThrow('Invalid date format'); // Invalid day
        expect(() => normalizeDate('29/02/2019')).toThrow('Invalid date format'); // Not a leap year
        expect(() => normalizeDate('01/13/2020')).toThrow('Invalid date format'); // Invalid month
      });

      it('throws for unrecognized formats', () => {
        expect(() => normalizeDate('2017/10/28')).toThrow('Invalid date format');
        expect(() => normalizeDate('10-28-2017')).toThrow('Invalid date format');
        expect(() => normalizeDate('Oct 28, 2017')).toThrow('Invalid date format');
        expect(() => normalizeDate('invalid')).toThrow('Invalid date format');
      });

      it('throws for whitespace-only input', () => {
        expect(() => normalizeDate('   ')).toThrow('Invalid date format');
      });
    });

    describe('whitespace handling', () => {
      it('trims whitespace from ISO dates', () => {
        const result = normalizeDate('  2017-10-28  ');
        expect(result.normalized).toBe('2017-10-28');
      });

      it('trims whitespace from DD/MM/YYYY dates', () => {
        const result = normalizeDate('  29/10/2019  ');
        expect(result.normalized).toBe('2019-10-29');
      });
    });
  });

  describe('normalizeDateSafe', () => {
    it('returns result for valid ISO dates', () => {
      const result = normalizeDateSafe('2017-10-28');
      expect(result).not.toBeNull();
      expect(result?.normalized).toBe('2017-10-28');
    });

    it('returns result for valid DD/MM/YYYY dates', () => {
      const result = normalizeDateSafe('29/10/2019');
      expect(result).not.toBeNull();
      expect(result?.normalized).toBe('2019-10-29');
    });

    it('returns null for invalid dates', () => {
      expect(normalizeDateSafe('invalid')).toBeNull();
      expect(normalizeDateSafe('2017-13-01')).toBeNull();
      expect(normalizeDateSafe('32/01/2020')).toBeNull();
    });

    it('returns null for non-string input', () => {
      expect(normalizeDateSafe(2017 as any)).toBeNull();
      expect(normalizeDateSafe(null)).toBeNull();
      expect(normalizeDateSafe(undefined)).toBeNull();
    });
  });

  describe('isValidDate', () => {
    it('returns true for valid ISO dates', () => {
      expect(isValidDate('2017-10-28')).toBe(true);
      expect(isValidDate('2024-02-29')).toBe(true);
    });

    it('returns true for valid DD/MM/YYYY dates', () => {
      expect(isValidDate('29/10/2019')).toBe(true);
      expect(isValidDate('01/03/2020')).toBe(true);
    });

    it('returns false for invalid dates', () => {
      expect(isValidDate('invalid')).toBe(false);
      expect(isValidDate('2017-13-01')).toBe(false);
      expect(isValidDate('32/01/2020')).toBe(false);
    });

    it('returns false for non-string input', () => {
      expect(isValidDate(2017)).toBe(false);
      expect(isValidDate(null)).toBe(false);
      expect(isValidDate(undefined)).toBe(false);
    });
  });
});
