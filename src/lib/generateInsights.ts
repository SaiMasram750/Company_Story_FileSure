/**
 * Generates financial narrative insights from normalized filing data
 * Creates compelling, evidence-based story elements without speculation
 */

import type { NormalizedFiling } from '../types/filing';
import type { FinancialNarrative, FinancialInsight, FinancialAnomaly } from '../types/storytelling';
import {
  getAllYearMetrics,
  calculateGrowth,
  findHighestRevenue,
  findHighestProfit,
  detectLossYears,
  detectLargeChanges,
  detectDataGaps,
  calculateAverageProfitMargin,
  hasEverHadLosses,
  calculateMissingYearsCount,
  calculateTotalReportingYears,
  getMissingYears,
} from './calculations';
import { formatINR, formatPercentage } from '../utils';

/**
 * Generate a compelling headline based on company performance
 */
function generateHeadline(filings: NormalizedFiling[], company: string): string {
  const years = getAllYearMetrics(filings);
  if (years.length === 0) return `${company}: Financial Overview`;

  const hasLosses = hasEverHadLosses(filings);
  const lastYear = years[years.length - 1];
  const firstYear = years[0];

  // If only one year of data
  if (years.length === 1) {
    if (lastYear.profit && lastYear.profit > 0) {
      return `${company}: Profitable Operations in ${lastYear.year}`;
    } else if (lastYear.profit && lastYear.profit < 0) {
      return `${company}: Operating at a Loss in ${lastYear.year}`;
    }
    return `${company}: Revenue of ${formatINR(lastYear.revenue || 0)}`;
  }

  // Multiple years - look for trajectory
  const isGrowing = lastYear.revenue && firstYear.revenue && lastYear.revenue > firstYear.revenue;

  if (isGrowing) {
    return `${company}: Growth Story from ${firstYear.year} to ${lastYear.year}`;
  }

  if (hasLosses && lastYear.profit && lastYear.profit > 0) {
    return `${company}: Path to Profitability`;
  }

  if (hasLosses) {
    return `${company}: Financial Challenges and Recovery`;
  }

  return `${company}: Operating Through ${lastYear.year}`;
}

/**
 * Generate a summary paragraph
 */
function generateSummary(filings: NormalizedFiling[]): string {
  const years = getAllYearMetrics(filings);
  if (years.length === 0) return 'No financial data available.';

  const totalReportingYears = calculateTotalReportingYears(filings);
  const dataYears = years.filter(y => y.revenue !== null || y.profit !== null).length;
  const hasLosses = hasEverHadLosses(filings);
  const missingYears = getMissingYears(filings);

  const profitStatus = hasLosses ? 'with periods of losses' : 'consistently profitable';

  let missingYearsText = '';
  if (missingYears.length > 0) {
    missingYearsText = ` Financial year ${missingYears.join(', ')} ${missingYears.length > 1 ? 'have' : 'has'} no available accounting data.`;
  }

  return `Financial records cover a reporting period of ${totalReportingYears} financial years, from ${years[0]?.year} to ${years[years.length - 1]?.year}. Financial data is available for ${dataYears} years, showing ${profitStatus} operations.${missingYearsText} The data reflects primary filings and does not include supplementary or withdrawn accounts.`;
}

/**
 * Generate key insights from financial data
 */
function generateKeyInsights(filings: NormalizedFiling[]): FinancialInsight[] {
  const insights: FinancialInsight[] = [];
  const years = getAllYearMetrics(filings);

  if (years.length === 0) return insights;

  // Insight 1: Highest revenue
  const highestRev = findHighestRevenue(filings);
  if (highestRev) {
    insights.push({
      title: 'Peak Revenue',
      description: `Highest revenue recorded in ${highestRev.year} at ${formatINR(highestRev.value)}`,
      metric: 'revenue',
      emphasis: 'positive',
      value: highestRev.value,
      unit: 'INR',
      supportingData: { year: highestRev.year },
    });
  }

  // Insight 2: Highest profit
  const highestProf = findHighestProfit(filings);
  if (highestProf && highestProf.value > 0) {
    insights.push({
      title: 'Best Profitability',
      description: `Maximum profit achieved in ${highestProf.year} at ${formatINR(highestProf.value)}`,
      metric: 'profit',
      emphasis: 'positive',
      value: highestProf.value,
      unit: 'INR',
      supportingData: { year: highestProf.year },
    });
  }

  // Insight 3: Profit margin trend
  const avgMargin = calculateAverageProfitMargin(filings);
  if (avgMargin !== 0) {
    const emphasis = avgMargin > 0 ? 'positive' : 'negative';
    insights.push({
      title: 'Average Profit Margin',
      description: `Typical profit margin across reporting periods: ${formatPercentage(avgMargin)}`,
      metric: 'margin',
      emphasis,
      value: avgMargin,
      unit: '%',
    });
  }

  // Insight 4: Growth trajectory
  if (years.length >= 2) {
    const firstYear = years[0];
    const lastYear = years[years.length - 1];
    if (firstYear.revenue !== null && lastYear.revenue !== null) {
      const growth = ((lastYear.revenue - firstYear.revenue) / firstYear.revenue) * 100;
      const emphasis = growth > 0 ? 'positive' : 'negative';
      const description =
        growth > 0
          ? `Revenue increased by ${formatPercentage(growth)} from ${firstYear.year} to ${lastYear.year}`
          : `Revenue declined by ${formatPercentage(Math.abs(growth))} from ${firstYear.year} to ${lastYear.year}`;

      insights.push({
        title: 'Revenue Trajectory',
        description,
        metric: 'growth',
        emphasis,
        value: growth,
        unit: '%',
      });
    }
  }

  // Insight 5: Loss periods
  const lossYears = detectLossYears(filings);
  if (lossYears.length > 0) {
    insights.push({
      title: 'Loss-Making Periods',
      description: `Negative profit reported in: ${lossYears.join(', ')}`,
      metric: 'profit',
      emphasis: 'warning',
      supportingData: { year: lossYears[0] },
    });
  }

  return insights;
}

/**
 * Detect anomalies in financial data
 */
function detectAnomalies(filings: NormalizedFiling[]): FinancialAnomaly[] {
  const anomalies: FinancialAnomaly[] = [];
  const years = getAllYearMetrics(filings);

  // Large changes
  const largeChanges = detectLargeChanges(filings);
  largeChanges.forEach(change => {
    if (change.revenueChange !== undefined && Math.abs(change.revenueChange) > 50) {
      anomalies.push({
        type: change.revenueChange > 0 ? 'large_growth' : 'large_decline',
        year: change.toYear,
        description: `Revenue ${change.revenueChange > 0 ? 'increased' : 'decreased'} by ${formatPercentage(Math.abs(change.revenueChange))} from ${change.fromYear}`,
        metric: 'revenue',
        magnitude: Math.abs(change.revenueChange),
        relatedYears: [change.fromYear, change.toYear],
      });
    }
  });

  // Profit transitions
  for (let i = 1; i < years.length; i++) {
    const growth = calculateGrowth(years[i - 1], years[i]);
    if (growth.hasNegativeToPositive) {
      anomalies.push({
        type: 'loss_to_profit',
        year: growth.toYear,
        description: `Transitioned from loss in ${growth.fromYear} to profit in ${growth.toYear}`,
        metric: 'profit',
        relatedYears: [growth.fromYear, growth.toYear],
      });
    }
    if (growth.hasPositiveToNegative) {
      anomalies.push({
        type: 'profit_to_loss',
        year: growth.toYear,
        description: `Shifted from profit in ${growth.fromYear} to loss in ${growth.toYear}`,
        metric: 'profit',
        relatedYears: [growth.fromYear, growth.toYear],
      });
    }
  }

  // Data gaps
  const gaps = detectDataGaps(filings);
  gaps.forEach(gap => {
    anomalies.push({
      type: 'gap_in_years',
      year: `${gap.startYear}–${gap.endYear}`,
      description: `Missing financial year ${gap.missingYears.join(', ')} between ${gap.startYear} and ${gap.endYear}`,
      metric: 'gap',
      magnitude: gap.gapYears,
    });
  });

  // Missing individual years
  const yearsWithMissing = years.filter(y => (y.revenue === null || y.profit === null) && (y.revenue !== null || y.profit !== null));
  yearsWithMissing.forEach(year => {
    if (year.revenue === null) {
      anomalies.push({
        type: 'missing_data',
        year: year.year,
        description: `Revenue not reported for ${year.year}`,
        metric: 'revenue',
      });
    }
    if (year.profit === null) {
      anomalies.push({
        type: 'missing_data',
        year: year.year,
        description: `Profit not reported for ${year.year}`,
        metric: 'profit',
      });
    }
  });

  return anomalies;
}

/**
 * Generate complete financial narrative
 */
export function generateFinancialNarrative(
  filings: NormalizedFiling[],
  company: string
): FinancialNarrative {
  const years = getAllYearMetrics(filings);
  const highestRevenue = findHighestRevenue(filings);
  const highestProfit = findHighestProfit(filings);
  const avgMargin = calculateAverageProfitMargin(filings);
  const hasLosses = hasEverHadLosses(filings);

  // Correctly calculate years with and without data
  const yearsWithData = years.filter(y => y.revenue !== null || y.profit !== null).length;
  const totalReportingYears = calculateTotalReportingYears(filings);
  const yearsWithoutData = calculateMissingYearsCount(filings);
  const missingYears = getMissingYears(filings);

  return {
    headline: generateHeadline(filings, company),
    summary: generateSummary(filings),
    keyFigures: {
      highestRevenue: highestRevenue || { year: 'N/A', value: 0 },
      highestProfit: highestProfit || { year: 'N/A', value: 0 },
      averageMargin: avgMargin,
      hasLosses,
    },
    keyInsights: generateKeyInsights(filings),
    anomalies: detectAnomalies(filings),
    gapsInData: detectDataGaps(filings).map(g => `${g.gapYears} year gap between ${g.startYear} and ${g.endYear} (missing: ${g.missingYears.join(', ')})`),
    timeline: {
      start: years[0]?.year || 'N/A',
      end: years[years.length - 1]?.year || 'N/A',
      totalReportingYears,
      yearsWithData,
      yearsWithMissingData: yearsWithoutData,
      missingYears,
    },
  };
}
