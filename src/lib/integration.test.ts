import { describe, it, expect } from 'vitest';
import { normalizeFilings } from './normalizeFilings';
import { validateFilings } from './validateFilings';

/**
 * Integration tests demonstrating the complete normalization pipeline
 * using real filings data
 */

describe('Phase 2: Financial Data Normalization and Validation', () => {
  describe('complete pipeline with real data scenarios', () => {
    it('normalizes and validates a complete filing history', () => {
      const rawFilings = [
        {
          id: 'S1001',
          form: 'Incorporation',
          filed: '2016-07-11',
          financial_year: null,
          directors: ['Meera Joshi', 'Arvind Rao'],
          capital_inr: 100000,
        },
        {
          id: 'S1014',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 1840000,
          profit: -310000,
        },
        {
          id: 'S1042',
          form: 'Accounts',
          filed: '2018-10-30',
          financial_year: '2017-18',
          unit: 'lakhs',
          revenue: 96.4,
          profit: 4.1,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1204',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'crores',
          revenue: 6.38,
          profit: 0.54,
        },
        {
          id: 'S1166',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        },
        {
          id: 'S1171',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 412.9,
          profit: 29.8,
          note: 'Revised',
        },
      ];

      // Step 1: Normalize
      const { normalized, errors: normErrors } = normalizeFilings(rawFilings);

      expect(normErrors).toHaveLength(0);
      expect(normalized).toHaveLength(8);

      // Step 2: Validate
      const result = validateFilings(normalized);

      // All data should normalize successfully
      expect(result.filings).toHaveLength(8);

      // Should detect the duplicate filing (S1081)
      expect(result.duplicates).toHaveLength(1);
      expect(result.duplicates[0].reason).toBe('identical_id_and_content');
      expect(result.warnings.some(w => w.error.includes('Duplicate'))).toBe(true);

      // Should have no errors (duplicates are warnings)
      expect(result.errors).toHaveLength(0);
    });

    it('converts all financial amounts to INR', () => {
      const rawFilings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 1840000,
          profit: -310000,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2018-10-30',
          financial_year: '2017-18',
          unit: 'lakhs',
          revenue: 96.4,
          profit: 4.1,
        },
        {
          id: 'S3',
          form: 'Accounts',
          filed: '2023-10-29',
          financial_year: '2022-23',
          unit: 'crores',
          revenue: 6.38,
          profit: 0.54,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);

      // S1: rupees (1:1)
      const s1 = normalized.find(f => f.id === 'S1');
      expect(s1?.revenue).toBe(1840000);
      expect(s1?.profit).toBe(-310000);

      // S2: lakhs (multiply by 100,000)
      const s2 = normalized.find(f => f.id === 'S2');
      expect(s2?.revenue).toBe(9640000);
      expect(Math.round(s2?.profit ?? 0)).toBe(410000);

      // S3: crores (multiply by 10,000,000)
      const s3 = normalized.find(f => f.id === 'S3');
      expect(s3?.revenue).toBe(63800000);
      expect(s3?.profit).toBe(5400000);
    });

    it('normalizes dates in both ISO and DD/MM/YYYY formats', () => {
      const rawFilings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);

      // Both should be in ISO format
      expect(normalized[0].filed).toBe('2019-10-29');
      expect(normalized[1].filed).toBe('2019-10-29');

      // Should record the original format
      expect(normalized[0].metadata.dateFormat).toBe('iso');
      expect(normalized[1].metadata.dateFormat).toBe('dd/mm/yyyy');
    });

    it('preserves original data for evidence', () => {
      const rawFiling = {
        id: 'S1014',
        form: 'Accounts',
        filed: '2017-10-28',
        financial_year: '2016-17',
        unit: 'rupees',
        revenue: 1840000,
        profit: -310000,
      };

      const { normalized } = normalizeFilings([rawFiling]);

      expect(normalized[0].original).toEqual(rawFiling);
    });

    it('detects and handles duplicate filings correctly', () => {
      const rawFilings = [
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
        {
          id: 'S1081',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const result = validateFilings(normalized);

      // Both filings present but detected as duplicates
      expect(result.filings).toHaveLength(2);
      expect(result.duplicates).toHaveLength(1);
      expect(result.duplicates[0].reason).toBe('identical_id_and_content');
    });

    it('selects revised account as primary over original', () => {
      const rawFilings = [
        {
          id: 'S1166',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        },
        {
          id: 'S1171',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 412.9,
          profit: 29.8,
          note: 'Revised',
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const result = validateFilings(normalized);

      const original = result.filings.find(f => f.id === 'S1166');
      const revised = result.filings.find(f => f.id === 'S1171');

      expect(revised?.metadata.isRevised).toBe(true);
      expect(revised?.metadata.isPrimary).toBe(true);
      expect(original?.metadata.isPrimary).toBe(false);
    });

    it('selects most recent filing as primary when no revision marked', () => {
      const rawFilings = [
        {
          id: 'S1a',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        },
        {
          id: 'S1b',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const result = validateFilings(normalized);

      const earlier = result.filings.find(f => f.id === 'S1a');
      const later = result.filings.find(f => f.id === 'S1b');

      expect(later?.metadata.isPrimary).toBe(true);
      expect(earlier?.metadata.isPrimary).toBe(false);
    });

    it('detects conflicting financial data in same year', () => {
      const rawFilings = [
        {
          id: 'S1a',
          form: 'Accounts',
          filed: '2022-10-27',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 402.9,
          profit: 31.5,
        },
        {
          id: 'S1b',
          form: 'Accounts',
          filed: '2022-12-15',
          financial_year: '2021-22',
          unit: 'lakhs',
          revenue: 420.0, // Different revenue
          profit: 31.5,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const result = validateFilings(normalized);

      expect(result.warnings.some(w => w.field === 'revenue' && w.error.includes('Conflicting'))).toBe(
        true
      );
    });

    it('does not silently replace missing data with zero', () => {
      const rawFilings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          profit: -310000,
          // Revenue is missing
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const result = validateFilings(normalized);

      const filing = result.filings[0];
      expect(filing.revenue).toBeUndefined();

      // Should generate a warning
      expect(result.warnings.some(w => w.error.includes('Missing') && w.field.includes('revenue'))).toBe(
        true
      );
    });

    it('does not interpolate missing financial years', () => {
      const rawFilings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2017-10-28',
          financial_year: '2016-17',
          unit: 'rupees',
          revenue: 1840000,
          profit: -310000,
        },
        {
          id: 'S2',
          form: 'Accounts',
          filed: '2019-10-29',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
          // Note: 2017-18 is missing, but we don't create it
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);

      expect(normalized).toHaveLength(2);
      expect(normalized.some(f => f.financial_year === '2017-18')).toBe(false);
    });

    it('tracks normalization metadata', () => {
      const rawFilings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '29/10/2019',
          financial_year: '2018-19',
          unit: 'lakhs',
          revenue: 214.7,
          profit: 18.2,
          note: 'Revised',
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);
      const filing = normalized[0];

      expect(filing.metadata).toMatchObject({
        isRevised: true,
        isPrimary: false, // Will be set during validation
        dateFormat: 'dd/mm/yyyy',
        financialUnit: 'lakhs',
        financialNormalized: true,
      });
    });

    it('handles filings with direct INR fields', () => {
      const rawFilings = [
        {
          id: 'S1077',
          form: 'Share allotment',
          filed: '2019-02-15',
          financial_year: null,
          shares: 15000,
          raised_inr: 4500000,
        },
        {
          id: 'S1102',
          form: 'Loan registered',
          filed: '2020-01-20',
          financial_year: null,
          lender: 'Sample Bank',
          amount_inr: 12000000,
        },
      ];

      const { normalized } = normalizeFilings(rawFilings);

      expect(normalized[0].raised_inr).toBe(4500000);
      expect(normalized[0].shares).toBe(15000);
      expect(normalized[1].amount_inr).toBe(12000000);
    });

    it('provides meaningful error messages for invalid data', () => {
      const invalidFilings = [
        {
          form: 'Accounts',
          filed: '2017-10-28',
          // Missing id
        },
        {
          id: 'S2',
          filed: '2017-10-28',
          // Missing form
        },
        {
          id: 'S3',
          form: 'Accounts',
          // Missing filed date
        },
      ];

      const { normalized, errors } = normalizeFilings(invalidFilings as any);

      expect(normalized).toHaveLength(0);
      expect(errors).toHaveLength(3);
      expect(errors[0].error).toContain('valid string id');
      expect(errors[1].error).toContain('form type');
      expect(errors[2].error).toContain('filed date');
    });
  });

  describe('requirements compliance', () => {
    it('✓ Requirement 1: Normalizes all financial amounts to INR', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'rupees', revenue: 1000, profit: 100 },
        { id: 'S2', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'lakhs', revenue: 1, profit: 0.1 },
        { id: 'S3', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'crores', revenue: 0.01, profit: 0.001 },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized[0].revenue).toBe(1000);
      expect(normalized[1].revenue).toBe(100000);
      expect(normalized[2].revenue).toBe(100000);
    });

    it('✓ Requirement 2: Supports rupees, lakhs, and crores', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S2', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'lakhs', revenue: 1, profit: 0.1 },
        { id: 'S3', form: 'Accounts', filed: '2020-01-01', financial_year: '2019-20', unit: 'crores', revenue: 0.01, profit: 0.001 },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized).toHaveLength(3);
    });

    it('✓ Requirement 3: Normalizes ISO and DD/MM/YYYY dates', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S2', form: 'Accounts', filed: '15/01/2020', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized[0].filed).toBe('2020-01-15');
      expect(normalized[1].filed).toBe('2020-01-15');
    });

    it('✓ Requirement 4: Detects duplicate filings by ID and content', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
      ];
      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);
      expect(result.duplicates).toHaveLength(1);
    });

    it('✓ Requirement 5: Detects revised accounts', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10, note: 'Revised' },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized[0].metadata.isRevised).toBe(true);
    });

    it('✓ Requirement 6: Uses explicitly revised accounts as primary', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S2', form: 'Accounts', filed: '2020-02-15', financial_year: '2019-20', unit: 'rupees', revenue: 110, profit: 11, note: 'Revised' },
      ];
      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);
      const revised = result.filings.find(f => f.id === 'S2');
      expect(revised?.metadata.isPrimary).toBe(true);
    });

    it('✓ Requirement 7: Preserves original records for evidence', () => {
      const filing = { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 };
      const { normalized } = normalizeFilings([filing]);
      expect(normalized[0].original).toEqual(filing);
    });

    it('✓ Requirement 8: Detects conflicting filings and missing values', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S2', form: 'Accounts', filed: '2020-02-15', financial_year: '2019-20', unit: 'rupees', revenue: 150, profit: 10 },
      ];
      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);
      expect(result.warnings.some(w => w.error.includes('Conflicting'))).toBe(true);
    });

    it('✓ Requirement 9: Does not silently replace missing data with zero', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', profit: 10 },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized[0].revenue).toBeUndefined();
    });

    it('✓ Requirement 10: Does not interpolate missing financial years', () => {
      const filings = [
        { id: 'S1', form: 'Accounts', filed: '2020-01-15', financial_year: '2019-20', unit: 'rupees', revenue: 100, profit: 10 },
        { id: 'S2', form: 'Accounts', filed: '2020-01-15', financial_year: '2021-22', unit: 'rupees', revenue: 120, profit: 12 },
      ];
      const { normalized } = normalizeFilings(filings);
      expect(normalized).toHaveLength(2);
      expect(normalized.every(f => f.financial_year === '2019-20' || f.financial_year === '2021-22')).toBe(true);
    });
  });
});
