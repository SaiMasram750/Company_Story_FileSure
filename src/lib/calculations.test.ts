import { describe, it, expect } from 'vitest';
import {
  calculateRevenueGrowth,
  calculateProfitGrowth,
  calculateProfitMargin,
  detectLossYears,
  detectLargeChanges,
  detectDataGaps,
  findHighestRevenue,
  findHighestProfit,
  hasEverHadLosses,
  getAllYearMetrics,
  getYearNumber,
} from './calculations';
import type { NormalizedFiling } from '../types/filing';

/**
 * Helper to create mock normalized filings
 */
function createMockFiling(
  id: string,
  year: string,
  revenue: number | null = null,
  profit: number | null = null
): NormalizedFiling {
  return {
    id,
    form: 'Accounts',
    filed: `2020-01-01`,
    financial_year: year,
    original: {},
    metadata: {
      isRevised: false,
      isPrimary: true,
      financialNormalized: true,
    },
    revenue: revenue ?? undefined,
    profit: profit ?? undefined,
  };
}

describe('Financial Calculations', () => {
  describe('getYearNumber', () => {
    it('extracts year number from financial year', () => {
      expect(getYearNumber('2016-17')).toBe(2016);
      expect(getYearNumber('2020-21')).toBe(2020);
      expect(getYearNumber('1999-00')).toBe(1999);
    });
  });

  describe('calculateRevenueGrowth', () => {
    it('calculates positive growth', () => {
      const growth = calculateRevenueGrowth(1000000, 1500000);
      expect(growth).toBe(50); // 50% growth
    });

    it('calculates negative growth (decline)', () => {
      const growth = calculateRevenueGrowth(1000000, 500000);
      expect(growth).toBe(-50); // -50% decline
    });

    it('handles zero previous year (returns null)', () => {
      const growth = calculateRevenueGrowth(0, 1000000);
      expect(growth).toBeNull();
    });

    it('handles missing previous year (returns null)', () => {
      const growth = calculateRevenueGrowth(null, 1000000);
      expect(growth).toBeNull();
    });

    it('handles missing current year (returns null)', () => {
      const growth = calculateRevenueGrowth(1000000, null);
      expect(growth).toBeNull();
    });

    it('handles undefined values (returns null)', () => {
      const growth = calculateRevenueGrowth(undefined, 1000000);
      expect(growth).toBeNull();
    });

    it('handles large growth correctly', () => {
      const growth = calculateRevenueGrowth(1000000, 10000000);
      expect(growth).toBe(900); // 900% growth
    });
  });

  describe('calculateProfitGrowth', () => {
    it('calculates profit growth with positive values', () => {
      const growth = calculateProfitGrowth(1000000, 2000000);
      expect(growth).toBe(100); // 100% growth
    });

    it('handles negative to positive profit transition', () => {
      const growth = calculateProfitGrowth(-1000000, 1000000);
      // Growth from -1M to +1M: (2M / 1M) * 100 = 200%
      // Using absolute value: (2M / abs(-1M)) * 100 = 200%
      expect(growth).toBe(200);
    });

    it('handles positive to negative profit transition', () => {
      const growth = calculateProfitGrowth(1000000, -1000000);
      expect(growth).toBe(-200); // -200% (from +1M to -1M)
    });

    it('handles zero previous profit (returns null)', () => {
      const growth = calculateProfitGrowth(0, 1000000);
      expect(growth).toBeNull();
    });

    it('handles missing profit data (returns null)', () => {
      const growth = calculateProfitGrowth(1000000, null);
      expect(growth).toBeNull();
    });
  });

  describe('calculateProfitMargin', () => {
    it('calculates positive margin correctly', () => {
      const margin = calculateProfitMargin(1000000, 100000);
      expect(margin).toBe(10); // 10% margin
    });

    it('calculates negative margin (loss)', () => {
      const margin = calculateProfitMargin(1000000, -100000);
      expect(margin).toBe(-10); // -10% margin
    });

    it('handles zero profit (0% margin)', () => {
      const margin = calculateProfitMargin(1000000, 0);
      expect(margin).toBe(0); // 0% margin (break-even)
    });

    it('returns null for zero revenue', () => {
      const margin = calculateProfitMargin(0, 100000);
      expect(margin).toBeNull();
    });

    it('returns null for missing revenue', () => {
      const margin = calculateProfitMargin(null, 100000);
      expect(margin).toBeNull();
    });

    it('returns null for missing profit', () => {
      const margin = calculateProfitMargin(1000000, null);
      expect(margin).toBeNull();
    });
  });

  describe('detectLossYears', () => {
    it('detects years with negative profit', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000), // profit
        createMockFiling('S2', '2020-21', 1000000, -50000), // loss
        createMockFiling('S3', '2021-22', 1000000, 100000), // profit
      ];

      const lossYears = detectLossYears(filings);
      expect(lossYears).toContain('2020-21');
      expect(lossYears).not.toContain('2019-20');
      expect(lossYears).not.toContain('2021-22');
    });

    it('returns empty array for all profitable years', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, 50000),
      ];

      const lossYears = detectLossYears(filings);
      expect(lossYears).toHaveLength(0);
    });

    it('ignores filings without profit data', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, null), // no profit data
        createMockFiling('S2', '2020-21', 1000000, -50000), // loss
      ];

      const lossYears = detectLossYears(filings);
      expect(lossYears).toEqual(['2020-21']);
    });
  });

  describe('detectLargeChanges', () => {
    it('detects >50% revenue growth', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 10000000, 500000), // 900% growth
      ];

      const changes = detectLargeChanges(filings);
      expect(changes).toHaveLength(1);
      expect(changes[0].revenueChange).toBe(900);
      // Both revenue and profit have large changes (900% and 400%)
      expect(changes[0].type).toBe('both');
    });

    it('detects >50% revenue decline', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 10000000, 500000),
        createMockFiling('S2', '2020-21', 1000000, 100000), // 90% decline, profit -80%
      ];

      const changes = detectLargeChanges(filings);
      expect(changes).toHaveLength(1);
      expect(changes[0].revenueChange).toBe(-90);
      // Both revenue and profit have large changes
      expect(changes[0].type).toBe('both');
    });

    it('returns empty for small changes', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1100000, 110000), // 10% growth
      ];

      const changes = detectLargeChanges(filings);
      expect(changes).toHaveLength(0);
    });

    it('detects large profit changes', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1100000, 600000), // 500% profit growth
      ];

      const changes = detectLargeChanges(filings);
      expect(changes).toHaveLength(1);
      expect(changes[0].profitChange).toBe(500);
    });
  });

  describe('detectDataGaps', () => {
    it('detects gaps between years', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2022-23', 1000000, 100000), // 2 year gap
      ];

      const gaps = detectDataGaps(filings);
      expect(gaps).toHaveLength(1);
      expect(gaps[0].gapYears).toBe(2);
    });

    it('returns empty for consecutive years', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, 100000),
        createMockFiling('S3', '2021-22', 1000000, 100000),
      ];

      const gaps = detectDataGaps(filings);
      expect(gaps).toHaveLength(0);
    });

    it('handles single year', () => {
      const filings = [createMockFiling('S1', '2019-20', 1000000, 100000)];

      const gaps = detectDataGaps(filings);
      expect(gaps).toHaveLength(0);
    });
  });

  describe('findHighestRevenue', () => {
    it('finds the highest revenue year', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 5000000, 500000),
        createMockFiling('S3', '2021-22', 2000000, 200000),
      ];

      const highest = findHighestRevenue(filings);
      expect(highest?.year).toBe('2020-21');
      expect(highest?.value).toBe(5000000);
    });

    it('returns null for no revenue data', () => {
      const filings = [createMockFiling('S1', '2019-20', null, 100000)];

      const highest = findHighestRevenue(filings);
      expect(highest).toBeNull();
    });
  });

  describe('findHighestProfit', () => {
    it('finds the highest profit year', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, 500000),
        createMockFiling('S3', '2021-22', 1000000, 200000),
      ];

      const highest = findHighestProfit(filings);
      expect(highest?.year).toBe('2020-21');
      expect(highest?.value).toBe(500000);
    });

    it('handles negative profits', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, -100000),
        createMockFiling('S2', '2020-21', 1000000, 50000),
        createMockFiling('S3', '2021-22', 1000000, -200000),
      ];

      const highest = findHighestProfit(filings);
      expect(highest?.year).toBe('2020-21');
      expect(highest?.value).toBe(50000);
    });
  });

  describe('hasEverHadLosses', () => {
    it('returns true for companies with loss years', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, -50000),
      ];

      expect(hasEverHadLosses(filings)).toBe(true);
    });

    it('returns false for all profitable years', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, 50000),
      ];

      expect(hasEverHadLosses(filings)).toBe(false);
    });
  });

  describe('getAllYearMetrics', () => {
    it('returns metrics for all years sorted chronologically', () => {
      const filings = [
        createMockFiling('S1', '2021-22', 1000000, 100000),
        createMockFiling('S2', '2019-20', 1000000, 100000),
        createMockFiling('S3', '2020-21', 1000000, 100000),
      ];

      const metrics = getAllYearMetrics(filings);
      expect(metrics).toHaveLength(3);
      expect(metrics[0].year).toBe('2019-20');
      expect(metrics[1].year).toBe('2020-21');
      expect(metrics[2].year).toBe('2021-22');
    });

    it('calculates profit margins', () => {
      const filings = [createMockFiling('S1', '2019-20', 1000000, 100000)];

      const metrics = getAllYearMetrics(filings);
      expect(metrics[0].profitMargin).toBe(10); // 10% margin
    });
  });
});
