import { describe, it, expect } from 'vitest';
import { normalizeFiling, normalizeFilings } from './normalizeFilings';

describe('filing normalization', () => {
  describe('normalizeFiling', () => {
    it('normalizes a basic Accounts filing with ISO date', () => {
      const filing = {
        id: 'S1014',
        form: 'Accounts',
        filed: '2017-10-28',
        financial_year: '2016-17',
        unit: 'rupees',
        revenue: 1840000,
        profit: -310000,
      };

      const result = normalizeFiling(filing);

      expect(result.id).toBe('S1014');
      expect(result.form).toBe('Accounts');
      expect(result.filed).toBe('2017-10-28');
      expect(result.financial_year).toBe('2016-17');
      expect(result.revenue).toBe(1840000); // 1 rupee = 1 INR
      expect(result.profit).toBe(-310000);
      expect(result.metadata.dateFormat).toBe('iso');
      expect(result.metadata.financialUnit).toBe('rupees');
      expect(result.metadata.financialNormalized).toBe(true);
    });

    it('normalizes a filing with DD/MM/YYYY date', () => {
      const filing = {
        id: 'S1081',
        form: 'Accounts',
        filed: '29/10/2019',
        financial_year: '2018-19',
        unit: 'lakhs',
        revenue: 214.7,
        profit: 18.2,
      };

      const result = normalizeFiling(filing);

      expect(result.filed).toBe('2019-10-29');
      expect(result.metadata.dateFormat).toBe('dd/mm/yyyy');
      expect(result.revenue).toBe(21470000); // 214.7 lakhs = 21,470,000 INR
      expect(result.profit).toBe(1820000); // 18.2 lakhs = 1,820,000 INR
    });

    it('normalizes a filing with crores unit', () => {
      const filing = {
        id: 'S1204',
        form: 'Accounts',
        filed: '2023-10-29',
        financial_year: '2022-23',
        unit: 'crores',
        revenue: 6.38,
        profit: 0.54,
      };

      const result = normalizeFiling(filing);

      expect(result.revenue).toBe(63800000); // 6.38 crores = 63,800,000 INR
      expect(result.profit).toBe(5400000); // 0.54 crores = 5,400,000 INR
    });

    it('normalizes a filing without financial data', () => {
      const filing = {
        id: 'S1001',
        form: 'Incorporation',
        filed: '2016-07-11',
        financial_year: null,
        directors: ['Meera Joshi', 'Arvind Rao'],
        capital_inr: 100000,
      };

      const result = normalizeFiling(filing);

      expect(result.id).toBe('S1001');
      expect(result.financial_year).toBeNull();
      expect(result.directors).toEqual(['Meera Joshi', 'Arvind Rao']);
      expect(result.capital_inr).toBe(100000);
      expect(result.revenue).toBeUndefined();
    });

    it('detects revised filings', () => {
      const filing = {
        id: 'S1171',
        form: 'Accounts',
        filed: '2022-12-15',
        financial_year: '2021-22',
        unit: 'lakhs',
        revenue: 412.9,
        profit: 29.8,
        note: 'Revised',
      };

      const result = normalizeFiling(filing);

      expect(result.metadata.isRevised).toBe(true);
    });

    it('detects non-revised filings', () => {
      const filing = {
        id: 'S1166',
        form: 'Accounts',
        filed: '2022-10-27',
        financial_year: '2021-22',
        unit: 'lakhs',
        revenue: 402.9,
        profit: 31.5,
      };

      const result = normalizeFiling(filing);

      expect(result.metadata.isRevised).toBe(false);
    });

    it('preserves original filing data', () => {
      const filing = {
        id: 'S1014',
        form: 'Accounts',
        filed: '2017-10-28',
        financial_year: '2016-17',
        unit: 'rupees',
        revenue: 1840000,
        profit: -310000,
      };

      const result = normalizeFiling(filing);

      expect(result.original).toEqual(filing);
    });

    it('throws for missing id', () => {
      const filing = {
        form: 'Accounts',
        filed: '2017-10-28',
      };

      expect(() => normalizeFiling(filing as any)).toThrow('valid string id');
    });

    it('throws for missing form', () => {
      const filing = {
        id: 'S1014',
        filed: '2017-10-28',
      };

      expect(() => normalizeFiling(filing as any)).toThrow('form type');
    });

    it('throws for missing filed date', () => {
      const filing = {
        id: 'S1014',
        form: 'Accounts',
      };

      expect(() => normalizeFiling(filing as any)).toThrow('filed date');
    });

    it('throws for invalid date format', () => {
      const filing = {
        id: 'S1014',
        form: 'Accounts',
        filed: 'invalid-date',
        financial_year: '2016-17',
      };

      expect(() => normalizeFiling(filing as any)).toThrow('Invalid date format');
    });

    it('handles filings with direct INR fields', () => {
      const filing = {
        id: 'S1077',
        form: 'Share allotment',
        filed: '2019-02-15',
        financial_year: null,
        shares: 15000,
        raised_inr: 4500000,
      };

      const result = normalizeFiling(filing);

      expect(result.raised_inr).toBe(4500000);
      expect(result.shares).toBe(15000);
      expect(result.metadata.financialNormalized).toBe(true);
    });
  });

  describe('normalizeFilings', () => {
    it('normalizes multiple valid filings', () => {
      const filings = [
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
      ];

      const result = normalizeFilings(filings);

      expect(result.normalized).toHaveLength(2);
      expect(result.errors).toHaveLength(0);
      expect(result.normalized[0].id).toBe('S1014');
      expect(result.normalized[1].revenue).toBe(9640000);
    });

    it('handles mix of valid and invalid filings', () => {
      const filings = [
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
          id: 'S1015',
          form: 'Annual return',
          filed: 'invalid-date',
          financial_year: '2016-17',
        },
      ];

      const result = normalizeFilings(filings);

      expect(result.normalized).toHaveLength(1);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].error).toContain('Invalid date format');
    });

    it('returns empty arrays for empty input', () => {
      const result = normalizeFilings([]);

      expect(result.normalized).toHaveLength(0);
      expect(result.errors).toHaveLength(0);
    });

    it('tracks error messages for failed filings', () => {
      const filings = [
        {
          form: 'Accounts',
          filed: '2017-10-28',
        },
      ];

      const result = normalizeFilings(filings as any);

      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].error).toContain('valid string id');
    });
  });
});
