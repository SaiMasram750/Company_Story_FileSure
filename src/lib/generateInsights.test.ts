import { describe, it, expect } from 'vitest';
import { generateFinancialNarrative } from './generateInsights';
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

describe('Financial Insights Generation', () => {
  describe('generateFinancialNarrative', () => {
    it('generates narrative for profitable company', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1500000, 200000),
        createMockFiling('S3', '2021-22', 2000000, 250000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.headline).toBeTruthy();
      expect(narrative.summary).toBeTruthy();
      expect(narrative.keyFigures.hasLosses).toBe(false);
      expect(narrative.keyFigures.highestRevenue.value).toBe(2000000);
      expect(narrative.keyFigures.highestProfit.value).toBe(250000);
      expect(narrative.timeline.yearsWithData).toBe(3);
    });

    it('generates narrative for company with losses', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, -100000),
        createMockFiling('S2', '2020-21', 1500000, 200000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.keyFigures.hasLosses).toBe(true);
      expect(narrative.anomalies.some(a => a.type === 'loss_to_profit')).toBe(true);
    });

    it('detects loss-making years in anomalies', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, -100000),
        createMockFiling('S2', '2020-21', 1000000, -50000),
        createMockFiling('S3', '2021-22', 1000000, 100000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      const insightHasLosses = narrative.keyInsights.some(
        i => i.title === 'Loss-Making Periods'
      );
      expect(insightHasLosses).toBe(true);
    });

    it('detects data gaps', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2022-23', 1500000, 200000), // 2 year gap
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.gapsInData.length).toBeGreaterThan(0);
      expect(narrative.anomalies.some(a => a.type === 'gap_in_years')).toBe(true);
    });

    it('generates headline for single year', () => {
      const filings = [createMockFiling('S1', '2019-20', 1000000, 100000)];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.headline).toContain('2019-20');
      expect(narrative.timeline.yearsWithData).toBe(1);
    });

    it('generates headline for growth company', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 2000000, 200000),
        createMockFiling('S3', '2021-22', 3000000, 300000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Growing Corp');

      expect(narrative.headline).toContain('Growth');
    });

    it('calculates average profit margin correctly', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000), // 10%
        createMockFiling('S2', '2020-21', 1000000, 200000), // 20%
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.keyFigures.averageMargin).toBe(15); // average of 10 and 20
    });

    it('detects large revenue changes in anomalies', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 10000000, 500000), // 900% growth
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      const hasLargeChange = narrative.anomalies.some(a => a.type === 'large_growth');
      expect(hasLargeChange).toBe(true);
    });

    it('handles missing data gracefully', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, null), // no profit
        createMockFiling('S2', '2020-21', null, 200000), // no revenue
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.timeline.yearsWithData).toBe(2);
      expect(narrative.anomalies.some(a => a.type === 'missing_data')).toBe(true);
    });

    it('generates insights with supporting data references', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 5000000, 500000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      const peakRevenueInsight = narrative.keyInsights.find(i => i.title === 'Peak Revenue');
      expect(peakRevenueInsight?.supportingData?.year).toBe('2020-21');
    });

    it('tracks timeline correctly', () => {
      const filings = [
        createMockFiling('S1', '2016-17', 1000000, 100000),
        createMockFiling('S2', '2017-18', 1000000, 100000),
        createMockFiling('S3', '2018-19', 1000000, 100000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.timeline.start).toBe('2016-17');
      expect(narrative.timeline.end).toBe('2018-19');
      expect(narrative.timeline.yearsWithData).toBe(3);
    });

    it('handles empty filing list gracefully', () => {
      const narrative = generateFinancialNarrative([], 'Test Company');

      expect(narrative.headline).toContain('Financial Overview');
      expect(narrative.keyInsights).toHaveLength(0);
      expect(narrative.timeline.yearsWithData).toBe(0);
    });

    it('detects profit-to-loss transitions', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, -50000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      const hasTransition = narrative.anomalies.some(a => a.type === 'profit_to_loss');
      expect(hasTransition).toBe(true);
    });

    it('generates summary with data quality notes', () => {
      const filings = [
        createMockFiling('S1', '2019-20', 1000000, 100000),
        createMockFiling('S2', '2020-21', 1000000, 100000),
      ];

      const narrative = generateFinancialNarrative(filings, 'Test Company');

      expect(narrative.summary).toContain('2 years');
    });
  });
});
