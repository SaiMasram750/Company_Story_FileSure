import { Filing, FinancialMetrics, ChartDataPoint } from './types';
import type { NormalizedFiling } from './types/filing';

export function normalizeToINR(value: number, unit: string | undefined): number {
  if (!unit || unit === 'rupees') return value;
  if (unit === 'lakhs') return value * 100000;
  if (unit === 'crores') return value * 10000000;
  return value;
}

export function formatINR(value: number): string {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function parseDate(dateStr: string): Date {
  const normalized = dateStr.replace(/\//g, '-');
  return new Date(normalized);
}

/**
 * Calculate financial metrics from either raw or normalized filings
 * Works with both Filing[] and NormalizedFiling[]
 */
export function calculateFinancialMetrics(filings: Filing[] | NormalizedFiling[]): FinancialMetrics {
  const accountsFilings = filings.filter(f => f.form === 'Accounts' && f.revenue !== undefined && f.profit !== undefined);

  const totalRevenue = accountsFilings.reduce((sum, f) => {
    // For NormalizedFiling, revenue is already in INR
    // For Filing, we need to apply unit conversion
    if ('metadata' in f) {
      return sum + (f.revenue || 0);
    }
    return sum + normalizeToINR(f.revenue!, f.unit);
  }, 0);

  const totalProfit = accountsFilings.reduce((sum, f) => {
    if ('metadata' in f) {
      return sum + (f.profit || 0);
    }
    return sum + normalizeToINR(f.profit!, f.unit);
  }, 0);

  const latestFiling = accountsFilings[accountsFilings.length - 1];
  const latestRevenue = latestFiling
    ? 'metadata' in latestFiling
      ? latestFiling.revenue || 0
      : normalizeToINR(latestFiling.revenue!, latestFiling.unit)
    : 0;
  const latestProfit = latestFiling
    ? 'metadata' in latestFiling
      ? latestFiling.profit || 0
      : normalizeToINR(latestFiling.profit!, latestFiling.unit)
    : 0;

  const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

  return {
    totalRevenue,
    totalProfit,
    profitMargin,
    latestRevenue,
    latestProfit,
  };
}

/**
 * Extract chart data from either raw or normalized filings
 * Works with both Filing[] and NormalizedFiling[]
 */
export function extractChartData(filings: Filing[] | NormalizedFiling[]): ChartDataPoint[] {
  const accountsFilings = filings
    .filter(f => f.form === 'Accounts' && f.revenue !== undefined && f.profit !== undefined && f.financial_year)
    .sort((a, b) => parseDate(a.filed).getTime() - parseDate(b.filed).getTime());

  return accountsFilings.map(f => ({
    year: f.financial_year!,
    revenue: 'metadata' in f ? (f.revenue || 0) : normalizeToINR(f.revenue!, f.unit),
    profit: 'metadata' in f ? (f.profit || 0) : normalizeToINR(f.profit!, f.unit),
  }));
}

/**
 * Sort filings by date
 * Works with both Filing[] and NormalizedFiling[]
 */
export function sortFilingsByDate(filings: Filing[] | NormalizedFiling[]): (Filing | NormalizedFiling)[] {
  return [...filings].sort((a, b) => parseDate(a.filed).getTime() - parseDate(b.filed).getTime());
}
