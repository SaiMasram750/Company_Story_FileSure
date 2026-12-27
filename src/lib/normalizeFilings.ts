/**
 * Normalizes raw filing data into consistent format
 * - Converts dates to ISO 8601
 * - Converts financial amounts to INR
 * - Preserves original data for evidence
 * - Tracks normalization metadata
 */

import { normalizeDate } from './normalizeDates';
import { normalizeFinancialValue, isValidUnit } from './currency';
import type { NormalizedFiling } from '../types/filing';

/**
 * Checks if a filing has been marked as revised
 */
function isRevisedFiling(filing: Record<string, unknown>): boolean {
  const note = filing.note;
  if (typeof note === 'string') {
    return note.toLowerCase().includes('revised');
  }
  return false;
}

/**
 * Extracts financial fields that need normalization
 */
function extractFinancialFields(filing: Record<string, unknown>): {
  revenue?: number;
  profit?: number;
  capital_inr?: number;
  raised_inr?: number;
  amount_inr?: number;
} {
  const result: ReturnType<typeof extractFinancialFields> = {};
  const unit = filing.unit;

  // Handle revenue and profit with unit conversion
  if (typeof filing.revenue === 'number') {
    const normalized = normalizeFinancialValue(filing.revenue, unit);
    if (normalized !== null) {
      result.revenue = normalized;
    }
  }

  if (typeof filing.profit === 'number') {
    const normalized = normalizeFinancialValue(filing.profit, unit);
    if (normalized !== null) {
      result.profit = normalized;
    }
  }

  // Handle direct INR fields (already in rupees)
  if (typeof filing.capital_inr === 'number') {
    result.capital_inr = filing.capital_inr;
  }

  if (typeof filing.raised_inr === 'number') {
    result.raised_inr = filing.raised_inr;
  }

  if (typeof filing.amount_inr === 'number') {
    result.amount_inr = filing.amount_inr;
  }

  return result;
}

/**
 * Checks if a filing has any financial fields
 */
function hasFinancialData(filing: Record<string, unknown>): boolean {
  return (
    typeof filing.revenue === 'number' ||
    typeof filing.profit === 'number' ||
    typeof filing.capital_inr === 'number' ||
    typeof filing.raised_inr === 'number' ||
    typeof filing.amount_inr === 'number'
  );
}

/**
 * Extracts non-financial fields that should be preserved
 */
function extractOtherFields(filing: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  const preserveFields = [
    'directors',
    'shareholders',
    'shares',
    'lender',
    'name',
    'note',
  ];

  for (const field of preserveFields) {
    if (field in filing) {
      result[field] = filing[field];
    }
  }

  return result;
}

/**
 * Normalizes a single filing record
 * @throws {Error} If filing ID is missing or date cannot be parsed
 */
export function normalizeFiling(filing: Record<string, unknown>): NormalizedFiling {
  // Validate required fields
  if (!filing.id || typeof filing.id !== 'string') {
    throw new Error('Filing must have a valid string id');
  }

  if (!filing.form || typeof filing.form !== 'string') {
    throw new Error(`Filing ${filing.id} must have a form type`);
  }

  if (!filing.filed || typeof filing.filed !== 'string') {
    throw new Error(`Filing ${filing.id} must have a filed date`);
  }

  // Normalize date
  const dateResult = normalizeDate(filing.filed as string);

  // Extract financial data
  const financialFields = extractFinancialFields(filing);
  const unit = filing.unit;
  const financialNormalized = hasFinancialData(filing);

  // Extract other fields
  const otherFields = extractOtherFields(filing);

  // Determine if filing is marked as revised
  const isRevised = isRevisedFiling(filing);

  const normalized: NormalizedFiling = {
    id: filing.id as string,
    form: filing.form as string,
    filed: dateResult.normalized,
    financial_year: (filing.financial_year as string | null) || null,
    original: filing,
    metadata: {
      isRevised,
      isPrimary: false, // Will be determined during validation
      dateFormat: dateResult.format,
      financialUnit: isValidUnit(unit) ? (unit as any) : null,
      financialNormalized,
    },
    ...financialFields,
    ...otherFields,
  };

  return normalized;
}

/**
 * Normalizes multiple filing records
 * Returns filings with normalization errors excluded and tracked separately
 */
export function normalizeFilings(
  filings: Array<Record<string, unknown>>
): {
  normalized: NormalizedFiling[];
  errors: Array<{ filing: Record<string, unknown>; error: string }>;
} {
  const normalized: NormalizedFiling[] = [];
  const errors: Array<{ filing: Record<string, unknown>; error: string }> = [];

  for (const filing of filings) {
    try {
      normalized.push(normalizeFiling(filing));
    } catch (error) {
      errors.push({
        filing,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  return { normalized, errors };
}
