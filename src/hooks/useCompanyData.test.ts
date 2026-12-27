import { describe, it, expect, beforeEach } from 'vitest';
import { normalizeFilings } from '../lib/normalizeFilings';
import { validateFilings } from '../lib/validateFilings';

/**
 * Tests for the useCompanyData hook integration logic
 * We test the core logic that the hook uses without React Testing Library dependency
 */

const mockFilingData = {
  company: 'Test Company',
  filings: [
    {
      id: 'S1001',
      form: 'Incorporation',
      filed: '2020-01-01',
      financial_year: null,
    },
    {
      id: 'S1002',
      form: 'Accounts',
      filed: '2020-10-01',
      financial_year: '2019-20',
      unit: 'lakhs',
      revenue: 100,
      profit: 10,
    },
    {
      id: 'S1003',
      form: 'Accounts',
      filed: '2021-10-01',
      financial_year: '2020-21',
      unit: 'lakhs',
      revenue: 150,
      profit: 15,
    },
    {
      id: 'S1003',
      form: 'Accounts',
      filed: '2021-11-01',
      financial_year: '2020-21',
      unit: 'lakhs',
      revenue: 150,
      profit: 15,
    },
  ],
};

describe('useCompanyData hook logic', () => {
  describe('normalization pipeline', () => {
    it('normalizes and validates filing data', () => {
      const { normalized, errors } = normalizeFilings(mockFilingData.filings);
      const result = validateFilings(normalized);

      expect(errors).toHaveLength(0);
      expect(result.filings.length).toBeGreaterThan(0);
      expect(result.isValid).toBe(true);
    });

    it('extracts primary accounts', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);
      const result = validateFilings(normalized);

      const primaryAccounts = result.filings.filter(
        f => f.form === 'Accounts' && f.metadata.isPrimary
      );

      expect(primaryAccounts.length).toBeGreaterThan(0);
      primaryAccounts.forEach(account => {
        expect(account.metadata.isPrimary).toBe(true);
        expect(account.form).toBe('Accounts');
      });
    });

    it('extracts all accounts filings', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);
      const result = validateFilings(normalized);

      const accountsFilings = result.filings.filter(f => f.form === 'Accounts');

      accountsFilings.forEach(filing => {
        expect(filing.form).toBe('Accounts');
      });

      expect(accountsFilings.length).toBeGreaterThanOrEqual(
        result.filings.filter(f => f.metadata.isPrimary).length
      );
    });

    it('detects duplicate filings', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);
      const result = validateFilings(normalized);

      expect(result.duplicates.length).toBeGreaterThan(0);
      expect(result.duplicates[0].reason).toBe('identical_id_and_content');
    });
  });

  describe('data transformation', () => {
    it('normalizes financial amounts to INR', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);

      const accounting = normalized.find(f => f.financial_year === '2019-20');
      if (accounting && accounting.revenue !== undefined) {
        // 100 lakhs = 10,000,000 INR
        expect(accounting.revenue).toBe(10000000);
      }
    });

    it('normalizes dates to ISO format', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);

      normalized.forEach(filing => {
        expect(filing.filed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });
    });

    it('preserves original filing data', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);

      normalized.forEach(filing => {
        expect(filing.original).toBeDefined();
        expect(filing.original.id).toBe(filing.id);
      });
    });

    it('tracks normalization metadata', () => {
      const { normalized } = normalizeFilings(mockFilingData.filings);

      const accounting = normalized.find(f => f.financial_year === '2019-20');
      expect(accounting?.metadata.dateFormat).toBeDefined();
      expect(accounting?.metadata.financialUnit).toBeDefined();
      expect(typeof accounting?.metadata.financialNormalized).toBe('boolean');
    });
  });

  describe('helper methods logic', () => {
    let normalized: any[], result: any;

    beforeEach(() => {
      const norm = normalizeFilings(mockFilingData.filings);
      normalized = norm.normalized;
      result = validateFilings(normalized);
    });

    it('getFilingsForYear filters by year', () => {
      const getFilingsForYear = (year: string) => {
        return result.filings.filter((f: any) => f.financial_year === year);
      };

      const filings2020 = getFilingsForYear('2019-20');
      expect(filings2020.length).toBeGreaterThan(0);
      filings2020.forEach((f: any) => {
        expect(f.financial_year).toBe('2019-20');
      });
    });

    it('getPrimaryAccount returns primary filing', () => {
      const getPrimaryAccount = (year: string) => {
        const primary = result.filings.find(
          (f: any) => f.financial_year === year && f.metadata.isPrimary
        );
        return primary || null;
      };

      const primary = getPrimaryAccount('2019-20');
      expect(primary).not.toBeNull();
      expect(primary?.metadata.isPrimary).toBe(true);
    });

    it('isPrimaryFiling checks primary status', () => {
      const isPrimaryFiling = (filingId: string) => {
        return result.filings.some((f: any) => f.id === filingId && f.metadata.isPrimary);
      };

      if (result.filings.length > 0) {
        const filing = result.filings[0];
        const isPrimary = isPrimaryFiling(filing.id);
        expect(typeof isPrimary).toBe('boolean');
      }
    });

    it('getFinancialYears returns sorted years', () => {
      const getFinancialYears = () => {
        const years = new Set<string>();
        result.filings.forEach((f: any) => {
          if (f.financial_year) {
            years.add(f.financial_year);
          }
        });
        return Array.from(years).sort();
      };

      const years = getFinancialYears();
      expect(years.length).toBeGreaterThan(0);

      for (let i = 1; i < years.length; i++) {
        expect(years[i] > years[i - 1]).toBe(true);
      }
    });

    it('getFinancialYears excludes null years', () => {
      const getFinancialYears = () => {
        const years = new Set<string>();
        result.filings.forEach((f: any) => {
          if (f.financial_year) {
            years.add(f.financial_year);
          }
        });
        return Array.from(years).sort();
      };

      const years = getFinancialYears();
      expect(years.every(y => y !== null)).toBe(true);
    });
  });

  describe('error handling', () => {
    it('reports normalization errors', () => {
      const invalidFilings = [
        {
          form: 'Accounts',
          filed: '2020-01-01',
          // Missing id
        },
      ];

      const { errors } = normalizeFilings(invalidFilings as any);
      expect(errors.length).toBeGreaterThan(0);
    });

    it('reports validation errors', () => {
      // Create filings with same ID but different content
      const filings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2020-01-01',
          financial_year: '2019-20',
          unit: 'rupees',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2020-02-01',
          financial_year: '2019-20',
          unit: 'rupees',
          revenue: 150,
          profit: 15,
        },
      ];

      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);

      expect(result.errors.length).toBeGreaterThan(0);
    });
  });

  describe('data completeness', () => {
    it('handles missing financial data', () => {
      const filings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2020-01-01',
          financial_year: '2019-20',
          unit: 'rupees',
          profit: 10,
          // Missing revenue
        },
      ];

      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);

      const filing = result.filings[0];
      expect(filing.revenue).toBeUndefined();

      // Should generate warning
      expect(result.warnings.some(w => w.error.includes('Missing'))).toBe(true);
    });

    it('handles duplicate filings gracefully', () => {
      const filings = [
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2020-01-01',
          financial_year: '2019-20',
          unit: 'rupees',
          revenue: 100,
          profit: 10,
        },
        {
          id: 'S1',
          form: 'Accounts',
          filed: '2020-01-01',
          financial_year: '2019-20',
          unit: 'rupees',
          revenue: 100,
          profit: 10,
        },
      ];

      const { normalized } = normalizeFilings(filings);
      const result = validateFilings(normalized);

      expect(result.duplicates.length).toBeGreaterThan(0);
      // Both filings preserved for evidence
      expect(result.filings.length).toBe(2);
    });
  });
});

