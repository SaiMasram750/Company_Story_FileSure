import { describe, it, expect } from 'vitest';
import { validateFilings } from './validateFilings';
import { normalizeFiling } from './normalizeFilings';
import type { NormalizedFiling } from '../types/filing';

describe('filing validation', () => {
  describe('duplicate detection', () => {
    it('detects identical duplicate filings', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.duplicates).toHaveLength(1);
      expect(result.duplicates[0].reason).toBe('identical_id_and_content');
      expect(result.warnings.some(w => w.error.includes('Duplicate filings'))).toBe(true);
    });

    it('detects same ID with different content', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-11-01',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 220.0,
          profit: 20.0,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.duplicates).toHaveLength(1);
      expect(result.duplicates[0].reason).toBe('identical_id');
      expect(result.errors.some(e => e.error.includes('different content'))).toBe(true);
    });

    it('does not flag different IDs as duplicates', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
        normalizeFiling({
          id: 'S1082',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.duplicates).toHaveLength(0);
    });
  });

  describe('revised filing detection and selection', () => {
    it('marks revised filings correctly', () => {
      const filings = [
        normalizeFiling({
          id: 'S1166',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        }),
        normalizeFiling({
          id: 'S1171',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 412.9,
          profit: 29.8,
          note: 'Revised',
        }),
      ];

      const result = validateFilings(filings);

      expect(result.filings[0].metadata.isRevised).toBe(false);
      expect(result.filings[1].metadata.isRevised).toBe(true);
    });

    it('selects explicitly revised account as primary', () => {
      const filings = [
        normalizeFiling({
          id: 'S1166',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        }),
        normalizeFiling({
          id: 'S1171',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 412.9,
          profit: 29.8,
          note: 'Revised',
        }),
      ];

      const result = validateFilings(filings);
      const markedFilings = result.filings;

      // S1171 (revised) should be primary
      const revised = markedFilings.find(f => f.id === 'S1171');
      expect(revised?.metadata.isPrimary).toBe(true);

      // S1166 (original) should not be primary
      const original = markedFilings.find(f => f.id === 'S1166');
      expect(original?.metadata.isPrimary).toBe(false);
    });

    it('selects most recent filing as primary when no revision marked', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081a',
          form: 'Accounts',
          filed: '2019-10-28',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.0,
          profit: 18.0,
        }),
        normalizeFiling({
          id: 'S1081b',
          form: 'Accounts',
          filed: '2019-10-29', // Later date
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
      ];

      const result = validateFilings(filings);
      const markedFilings = result.filings;

      // S1081b (filed later) should be primary
      const later = markedFilings.find(f => f.id === 'S1081b');
      expect(later?.metadata.isPrimary).toBe(true);

      // S1081a (filed earlier) should not be primary
      const earlier = markedFilings.find(f => f.id === 'S1081a');
      expect(earlier?.metadata.isPrimary).toBe(false);
    });
  });

  describe('conflict detection', () => {
    it('detects conflicting revenue values for the same year', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081a',
          form: 'Accounts',
          filed: '2019-10-28',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.0,
          profit: 18.0,
        }),
        normalizeFiling({
          id: 'S1081b',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 220.0,
          profit: 18.0,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.warnings.some(w => w.field === 'revenue' && w.error.includes('Conflicting'))).toBe(
        true
      );
    });

    it('detects conflicting profit values for the same year', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081a',
          form: 'Accounts',
          filed: '2019-10-28',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.0,
        }),
        normalizeFiling({
          id: 'S1081b',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 20.0,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.warnings.some(w => w.field === 'profit' && w.error.includes('Conflicting'))).toBe(
        true
      );
    });

    it('does not report conflicts for different years', () => {
      const filings = [
        normalizeFiling({
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 1840000,
          profit: -310000,
        }),
        normalizeFiling({
          id: 'S1042',
          form: 'Accounts',
          filed: '2018-10-30',
          financial_year: '2017-18',
          unit: 'lakhs',
          revenue: 96.4,
          profit: 4.1,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.warnings.filter(w => w.field === 'revenue')).toHaveLength(0);
    });
  });

  describe('missing value detection', () => {
    it('detects missing revenue in Accounts filing', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          profit: 18.2,
        }) as NormalizedFiling,
      ];

      // Manually remove revenue to simulate missing data
      delete filings[0].revenue;

      const result = validateFilings(filings);

      expect(result.warnings.some(w => w.field.includes('revenue') && w.error.includes('Missing'))).toBe(
        true
      );
    });

    it('detects missing profit in Accounts filing', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
        }) as NormalizedFiling,
      ];

      // Manually remove profit to simulate missing data
      delete filings[0].profit;

      const result = validateFilings(filings);

      expect(result.warnings.some(w => w.field.includes('profit') && w.error.includes('Missing'))).toBe(
        true
      );
    });

    it('does not report missing financial data for non-Accounts filings', () => {
      const filings = [
        normalizeFiling({
          id: 'S1015',
          form: 'Annual return',
          filed: '2017-11-26',
          financial_year: '2016-17',
          shareholders: 2,
        }) as NormalizedFiling,
      ];

      const result = validateFilings(filings);

      expect(result.warnings.filter(w => w.error.includes('Missing financial'))).toHaveLength(0);
    });
  });

  describe('overall validation', () => {
    it('returns valid result when no errors or warnings', () => {
      const filings = [
        normalizeFiling({
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 1840000,
          profit: -310000,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(result.warnings).toHaveLength(0);
    });

    it('returns invalid result when errors present', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-11-01',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 220.0,
          profit: 20.0,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('returns valid result with only warnings', () => {
      const filings = [
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
        normalizeFiling({
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        }),
      ];

      const result = validateFilings(filings);

      expect(result.isValid).toBe(true); // Only warning, no error
      expect(result.warnings.length).toBeGreaterThan(0);
    });
  });
});
