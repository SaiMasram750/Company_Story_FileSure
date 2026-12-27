/**
 * Types for financial storytelling and narrative generation
 */

/**
 * Financial metrics for a single year
 */
export interface YearMetrics {
  year: string;
  revenue: number | null;
  profit: number | null;
  profitMargin: number | null; // profit / revenue * 100
}

/**
 * Year-over-year growth calculations
 */
export interface GrowthMetrics {
  fromYear: string;
  toYear: string;
  revenueGrowth: number | null; // percentage
  profitGrowth: number | null; // percentage
  profitMarginChange: number | null; // percentage points
  isPositive: boolean;
  hasNegativeToPositive: boolean;
  hasPositiveToNegative: boolean;
}

/**
 * Financial anomaly or unusual occurrence
 */
export interface FinancialAnomaly {
  type: 'missing_data' | 'large_growth' | 'large_decline' | 'loss_to_profit' | 'profit_to_loss' | 'gap_in_years';
  year: string;
  description: string;
  metric: 'revenue' | 'profit' | 'both' | 'gap';
  magnitude?: number; // percentage change or years gap
  relatedYears?: string[]; // adjacent years for context
  filingReferences?: string[]; // filing IDs
}

/**
 * Key insight or narrative point
 */
export interface FinancialInsight {
  title: string;
  description: string;
  metric: 'revenue' | 'profit' | 'margin' | 'growth' | 'anomaly';
  emphasis: 'positive' | 'negative' | 'neutral' | 'warning';
  value?: number;
  unit?: string;
  supportingData?: {
    year?: string;
    filingId?: string;
    originalValue?: number;
    normalizedValue?: number;
  };
}

/**
 * Complete financial narrative
 */
export interface FinancialNarrative {
  headline: string;
  summary: string;
  keyFigures: {
    highestRevenue: { year: string; value: number };
    highestProfit: { year: string; value: number };
    averageMargin: number;
    hasLosses: boolean;
  };
  keyInsights: FinancialInsight[];
  anomalies: FinancialAnomaly[];
  gapsInData: string[];
  timeline: {
    start: string;
    end: string;
    totalReportingYears: number;
    yearsWithData: number;
    yearsWithMissingData: number;
    missingYears: string[];
  };
}

/**
 * Financial story context
 */
export interface StoryContext {
  company: string;
  yearsAvailable: string[];
  hasCompleteData: boolean;
  dataQualityNotes: string[];
}
