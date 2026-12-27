/**
 * Financial calculations for storytelling
 * Handles all numeric transformations with safe null/zero handling
 */

import type { NormalizedFiling } from '../types/filing';
import type { YearMetrics, GrowthMetrics } from '../types/storytelling';

/**
 * Extract year from financial year string (e.g., "2016-17" → 2016)
 */
export function getYearNumber(financialYear: string): number {
  const match = financialYear.match(/^(\d{4})/);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Calculate year-over-year revenue growth percentage
 * Returns null if either year has no revenue data
 * Never replaces missing values with zero
 */
export function calculateRevenueGrowth(
  previousYearRevenue: number | null | undefined,
  currentYearRevenue: number | null | undefined
): number | null {
  // If either value is missing/undefined, we cannot calculate growth
  if (previousYearRevenue === null || previousYearRevenue === undefined) return null;
  if (currentYearRevenue === null || currentYearRevenue === undefined) return null;

  // If previous year revenue is zero, growth is undefined (would be infinite)
  if (previousYearRevenue === 0) return null;

  return ((currentYearRevenue - previousYearRevenue) / Math.abs(previousYearRevenue)) * 100;
}

/**
 * Calculate year-over-year profit growth percentage
 * Handles negative profits safely
 * Returns null if either year has no profit data
 */
export function calculateProfitGrowth(
  previousYearProfit: number | null | undefined,
  currentYearProfit: number | null | undefined
): number | null {
  // If either value is missing/undefined, we cannot calculate growth
  if (previousYearProfit === null || previousYearProfit === undefined) return null;
  if (currentYearProfit === null || currentYearProfit === undefined) return null;

  // If previous year profit is zero, growth is undefined
  if (previousYearProfit === 0) return null;

  return ((currentYearProfit - previousYearProfit) / Math.abs(previousYearProfit)) * 100;
}

/**
 * Calculate profit margin (profit / revenue * 100)
 * Returns null if revenue is missing or zero
 * Preserves negative profit values
 */
export function calculateProfitMargin(
  revenue: number | null | undefined,
  profit: number | null | undefined
): number | null {
  if (revenue === null || revenue === undefined) return null;
  if (profit === null || profit === undefined) return null;

  // Cannot calculate margin if revenue is zero
  if (revenue === 0) return null;

  return (profit / revenue) * 100;
}

/**
 * Extract metrics for a specific financial year from accounts
 */
export function getYearMetrics(
  filings: NormalizedFiling[],
  financialYear: string
): YearMetrics {
  const filing = filings.find(f => f.financial_year === financialYear && f.form === 'Accounts');

  return {
    year: financialYear,
    revenue: filing?.revenue ?? null,
    profit: filing?.profit ?? null,
    profitMargin: filing ? calculateProfitMargin(filing.revenue, filing.profit) : null,
  };
}

/**
 * Get metrics for all financial years
 * Returns array sorted chronologically
 */
export function getAllYearMetrics(filings: NormalizedFiling[]): YearMetrics[] {
  const years = new Set<string>();

  // Collect all financial years
  filings.forEach(f => {
    if (f.financial_year && f.form === 'Accounts') {
      years.add(f.financial_year);
    }
  });

  // Sort years chronologically
  const sortedYears = Array.from(years).sort((a, b) => getYearNumber(a) - getYearNumber(b));

  return sortedYears.map(year => getYearMetrics(filings, year));
}

/**
 * Calculate growth between two consecutive years
 * Handles missing data gracefully
 */
export function calculateGrowth(from: YearMetrics, to: YearMetrics): GrowthMetrics {
  const revenueGrowth = calculateRevenueGrowth(from.revenue, to.revenue);
  const profitGrowth = calculateProfitGrowth(from.profit, to.profit);

  // Calculate profit margin change (in percentage points, not percentage)
  let profitMarginChange: number | null = null;
  if (from.profitMargin !== null && to.profitMargin !== null) {
    profitMarginChange = to.profitMargin - from.profitMargin;
  }

  // Detect transitions
  const hasNegativeToPositive =
    from.profit !== null &&
    to.profit !== null &&
    from.profit < 0 &&
    to.profit >= 0;

  const hasPositiveToNegative =
    from.profit !== null &&
    to.profit !== null &&
    from.profit >= 0 &&
    to.profit < 0;

  return {
    fromYear: from.year,
    toYear: to.year,
    revenueGrowth,
    profitGrowth,
    profitMarginChange,
    isPositive: (revenueGrowth ?? 0) > 0,
    hasNegativeToPositive,
    hasPositiveToNegative,
  };
}

/**
 * Find the highest revenue in the dataset
 */
export function findHighestRevenue(filings: NormalizedFiling[]): { year: string; value: number } | null {
  const years = getAllYearMetrics(filings);
  let highest: { year: string; value: number } | null = null;

  years.forEach(year => {
    if (year.revenue !== null && (!highest || year.revenue > highest.value)) {
      highest = { year: year.year, value: year.revenue };
    }
  });

  return highest;
}

/**
 * Find the highest profit in the dataset
 */
export function findHighestProfit(filings: NormalizedFiling[]): { year: string; value: number } | null {
  const years = getAllYearMetrics(filings);
  let highest: { year: string; value: number } | null = null;

  years.forEach(year => {
    if (year.profit !== null && (!highest || year.profit > highest.value)) {
      highest = { year: year.year, value: year.profit };
    }
  });

  return highest;
}

/**
 * Detect loss-making years (negative profit)
 */
export function detectLossYears(filings: NormalizedFiling[]): string[] {
  const years = getAllYearMetrics(filings);
  return years.filter(year => year.profit !== null && year.profit < 0).map(y => y.year);
}

/**
 * Detect large changes (>50% growth/decline)
 */
export function detectLargeChanges(filings: NormalizedFiling[]): Array<{
  fromYear: string;
  toYear: string;
  revenueChange?: number;
  profitChange?: number;
  type: 'growth' | 'decline' | 'both';
}> {
  const years = getAllYearMetrics(filings);
  const changes: Array<{
    fromYear: string;
    toYear: string;
    revenueChange?: number;
    profitChange?: number;
    type: 'growth' | 'decline' | 'both';
  }> = [];

  for (let i = 1; i < years.length; i++) {
    const growth = calculateGrowth(years[i - 1], years[i]);

    const hasLargeRevenueChange =
      growth.revenueGrowth !== null && Math.abs(growth.revenueGrowth) > 50;
    const hasLargeProfitChange = growth.profitGrowth !== null && Math.abs(growth.profitGrowth) > 50;

    if (hasLargeRevenueChange || hasLargeProfitChange) {
      let type: 'growth' | 'decline' | 'both' = 'both';
      
      if (hasLargeRevenueChange && !hasLargeProfitChange) {
        type = growth.revenueGrowth && growth.revenueGrowth > 0 ? 'growth' : 'decline';
      } else if (hasLargeProfitChange && !hasLargeRevenueChange) {
        type = growth.profitGrowth && growth.profitGrowth > 0 ? 'growth' : 'decline';
      }

      changes.push({
        fromYear: growth.fromYear,
        toYear: growth.toYear,
        revenueChange: growth.revenueGrowth ?? undefined,
        profitChange: growth.profitGrowth ?? undefined,
        type,
      });
    }
  }

  return changes;
}

/**
 * Detect gaps in financial data (missing years)
 * Returns actual missing years between first and last available year
 */
export function detectDataGaps(filings: NormalizedFiling[]): Array<{
  startYear: string;
  endYear: string;
  gapYears: number;
  missingYears: string[];
}> {
  const allYears = getAllYearMetrics(filings);
  const availableYears = allYears
    .filter(y => y.revenue !== null || y.profit !== null)
    .map(y => getYearNumber(y.year));

  if (availableYears.length < 2) return [];

  const sortedAvailable = [...new Set(availableYears)].sort((a, b) => a - b);
  const firstYear = sortedAvailable[0];
  const lastYear = sortedAvailable[sortedAvailable.length - 1];

  // Generate all expected years in range
  const expectedYears: number[] = [];
  for (let year = firstYear; year <= lastYear; year++) {
    expectedYears.push(year);
  }

  // Find missing years
  const missingYearNumbers = expectedYears.filter(year => !sortedAvailable.includes(year));

  if (missingYearNumbers.length === 0) return [];

  // Group consecutive missing years into gaps
  const gaps = [];
  let gapStart = missingYearNumbers[0];
  let gapEnd = missingYearNumbers[0];

  for (let i = 1; i < missingYearNumbers.length; i++) {
    if (missingYearNumbers[i] === gapEnd + 1) {
      gapEnd = missingYearNumbers[i];
    } else {
      // Gap ended, record it
      const gapSize = gapEnd - gapStart + 1;
      const missingYearsInGap = missingYearNumbers.slice(
        missingYearNumbers.indexOf(gapStart),
        missingYearNumbers.indexOf(gapEnd) + 1
      );
      gaps.push({
        startYear: `${gapStart - 1}-${String(gapStart).slice(-2)}`,
        endYear: `${gapEnd}-${String(gapEnd + 1).slice(-2)}`,
        gapYears: gapSize,
        missingYears: missingYearsInGap.map(y => `${y}-${String(y + 1).slice(-2)}`),
      });
      gapStart = missingYearNumbers[i];
      gapEnd = missingYearNumbers[i];
    }
  }

  // Add final gap
  const finalGapSize = gapEnd - gapStart + 1;
  const finalMissingYears = missingYearNumbers.slice(
    missingYearNumbers.indexOf(gapStart),
    missingYearNumbers.indexOf(gapEnd) + 1
  );
  gaps.push({
    startYear: `${gapStart - 1}-${String(gapStart).slice(-2)}`,
    endYear: `${gapEnd}-${String(gapEnd + 1).slice(-2)}`,
    gapYears: finalGapSize,
    missingYears: finalMissingYears.map(y => `${y}-${String(y + 1).slice(-2)}`),
  });

  return gaps;
}

/**
 * Calculate average profit margin across all years with complete data
 */
export function calculateAverageProfitMargin(filings: NormalizedFiling[]): number {
  const years = getAllYearMetrics(filings);
  const margins = years.filter(y => y.profitMargin !== null).map(y => y.profitMargin!);

  if (margins.length === 0) return 0;
  return margins.reduce((a, b) => a + b, 0) / margins.length;
}

/**
 * Check if company ever had losses
 */
export function hasEverHadLosses(filings: NormalizedFiling[]): boolean {
  return detectLossYears(filings).length > 0;
}

/**
 * Calculate total missing years in the reporting period
 * Returns count of years between first and last available year that have no data
 */
export function calculateMissingYearsCount(filings: NormalizedFiling[]): number {
  const allYears = getAllYearMetrics(filings);
  const availableYears = allYears
    .filter(y => y.revenue !== null || y.profit !== null)
    .map(y => getYearNumber(y.year));

  if (availableYears.length < 2) return 0;

  const sortedAvailable = [...new Set(availableYears)].sort((a, b) => a - b);
  const firstYear = sortedAvailable[0];
  const lastYear = sortedAvailable[sortedAvailable.length - 1];
  const totalYearsInPeriod = lastYear - firstYear + 1;
  const yearsWithData = sortedAvailable.length;

  return totalYearsInPeriod - yearsWithData;
}

/**
 * Calculate total reporting period years
 * Returns count of all years from first to last available year
 */
export function calculateTotalReportingYears(filings: NormalizedFiling[]): number {
  const allYears = getAllYearMetrics(filings);
  const availableYears = allYears
    .filter(y => y.revenue !== null || y.profit !== null)
    .map(y => getYearNumber(y.year));

  if (availableYears.length === 0) return 0;

  const sortedAvailable = [...new Set(availableYears)].sort((a, b) => a - b);
  const firstYear = sortedAvailable[0];
  const lastYear = sortedAvailable[sortedAvailable.length - 1];

  return lastYear - firstYear + 1;
}

/**
 * Get list of missing financial years
 */
export function getMissingYears(filings: NormalizedFiling[]): string[] {
  const allYears = getAllYearMetrics(filings);
  const availableYears = allYears
    .filter(y => y.revenue !== null || y.profit !== null)
    .map(y => getYearNumber(y.year));

  if (availableYears.length < 2) return [];

  const sortedAvailable = [...new Set(availableYears)].sort((a, b) => a - b);
  const firstYear = sortedAvailable[0];
  const lastYear = sortedAvailable[sortedAvailable.length - 1];

  const expectedYears: number[] = [];
  for (let year = firstYear; year <= lastYear; year++) {
    expectedYears.push(year);
  }

  const missingYearNumbers = expectedYears.filter(year => !sortedAvailable.includes(year));
  return missingYearNumbers.map(y => `${y}-${String(y + 1).slice(-2)}`);
}

/**
 * Calculate total revenue across all years
 * Skips years with missing data (never fills with zero)
 */
export function calculateTotalRevenue(filings: NormalizedFiling[]): number {
  const years = getAllYearMetrics(filings);
  return years.reduce((total, year) => total + (year.revenue ?? 0), 0);
}
