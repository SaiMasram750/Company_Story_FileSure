/**
 * Validates normalized filing data
 * - Detects duplicate filings (by ID and content)
 * - Identifies revised accounts
 * - Selects primary filing for each financial year
 * - Detects conflicting data
 * - Validates for missing values
 */

import type { NormalizedFiling, ValidationError, ValidationResult, DuplicateGroup } from '../types/filing';

/**
 * Generates a content hash for duplicate detection
 * Uses financial year, form, and financial data for comparison
 */
function getContentHash(filing: NormalizedFiling): string {
  const parts = [
    filing.financial_year || 'no-year',
    filing.form,
    filing.revenue !== undefined ? filing.revenue.toString() : 'no-revenue',
    filing.profit !== undefined ? filing.profit.toString() : 'no-profit',
  ];
  return parts.join('|');
}

/**
 * Finds duplicate filings
 * Returns groups of duplicate filings
 */
function findDuplicates(filings: NormalizedFiling[]): DuplicateGroup[] {
  const groups: DuplicateGroup[] = [];

  // Group filings by ID
  const byId = new Map<string, NormalizedFiling[]>();
  for (const filing of filings) {
    const list = byId.get(filing.id) ?? [];
    list.push(filing);
    byId.set(filing.id, list);
  }

  // Find duplicate IDs
  for (const [, filingsWithId] of byId) {
    if (filingsWithId.length > 1) {
      // Check if they have identical content
      const hashes = filingsWithId.map(getContentHash);
      const uniqueHashes = new Set(hashes);

      if (uniqueHashes.size === 1) {
        // All are identical content
        groups.push({
          ids: filingsWithId.map(f => `${f.id}@${f.filed}`),
          reason: 'identical_id_and_content',
          primaryId: filingsWithId[0].id,
        });
      } else {
        // Same ID but different content (should be flagged)
        groups.push({
          ids: filingsWithId.map(f => `${f.id}@${f.filed}`),
          reason: 'identical_id',
          primaryId: filingsWithId[0].id,
        });
      }
    }
  }

  return groups;
}

/**
 * Selects the primary filing for each financial year with Accounts data
 * Rules:
 * 1. If a filing is marked as "Revised", use it as primary
 * 2. Otherwise, use the most recently filed one
 */
function selectPrimaryFilings(filings: NormalizedFiling[]): Map<string, NormalizedFiling> {
  const byYear = new Map<string, NormalizedFiling[]>();

  // Group by financial year (only Accounts filings)
  for (const filing of filings) {
    if (filing.form === 'Accounts' && filing.financial_year) {
      const list = byYear.get(filing.financial_year) ?? [];
      list.push(filing);
      byYear.set(filing.financial_year, list);
    }
  }

  const primaryMap = new Map<string, NormalizedFiling>();

  for (const [year, yearsFilings] of byYear) {
    // Look for explicitly revised account
    const revised = yearsFilings.find(f => f.metadata.isRevised);
    if (revised) {
      primaryMap.set(year, revised);
      continue;
    }

    // Otherwise, use the most recently filed
    const sorted = [...yearsFilings].sort((a, b) => {
      return new Date(b.filed).getTime() - new Date(a.filed).getTime();
    });

    primaryMap.set(year, sorted[0]);
  }

  return primaryMap;
}

/**
 * Checks for financial data conflicts in filings for the same year
 */
function detectConflicts(filings: NormalizedFiling[]): ValidationError[] {
  const errors: ValidationError[] = [];
  const byYear = new Map<string, NormalizedFiling[]>();

  // Group Accounts filings by year
  for (const filing of filings) {
    if (filing.form === 'Accounts' && filing.financial_year) {
      const list = byYear.get(filing.financial_year) ?? [];
      list.push(filing);
      byYear.set(filing.financial_year, list);
    }
  }

  // Check for conflicting data in the same year
  for (const [year, yearsFilings] of byYear) {
    if (yearsFilings.length <= 1) continue;

    // Check revenue conflicts
    const revenues = new Set<number>();
    for (const filing of yearsFilings) {
      if (filing.revenue !== undefined) {
        revenues.add(filing.revenue);
      }
    }

    if (revenues.size > 1) {
      errors.push({
        filingId: year,
        field: 'revenue',
        error: `Conflicting revenue values for financial year ${year}: ${Array.from(revenues).join(', ')} INR`,
        severity: 'warning',
        value: Array.from(revenues),
      });
    }

    // Check profit conflicts
    const profits = new Set<number>();
    for (const filing of yearsFilings) {
      if (filing.profit !== undefined) {
        profits.add(filing.profit);
      }
    }

    if (profits.size > 1) {
      errors.push({
        filingId: year,
        field: 'profit',
        error: `Conflicting profit values for financial year ${year}: ${Array.from(profits).join(', ')} INR`,
        severity: 'warning',
        value: Array.from(profits),
      });
    }
  }

  return errors;
}

/**
 * Checks for missing financial values in Accounts filings
 */
function detectMissingValues(filings: NormalizedFiling[]): ValidationError[] {
  const errors: ValidationError[] = [];

  for (const filing of filings) {
    if (filing.form === 'Accounts') {
      const issues: string[] = [];

      if (filing.revenue === undefined) {
        issues.push('revenue');
      }

      if (filing.profit === undefined) {
        issues.push('profit');
      }

      if (issues.length > 0) {
        errors.push({
          filingId: filing.id,
          field: issues.join(', '),
          error: `Missing financial data: ${issues.join(', ')}`,
          severity: 'warning',
        });
      }
    }
  }

  return errors;
}

/**
 * Validates normalized filings
 * - Detects duplicates
 * - Identifies revised accounts
 * - Selects primary filing for each year
 * - Detects conflicts
 * - Checks for missing values
 */
export function validateFilings(filings: NormalizedFiling[]): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Find duplicates
  const duplicates = findDuplicates(filings);

  // Select primary filings
  const primaryMap = selectPrimaryFilings(filings);

  // Mark filings as primary
  const markedFilings = filings.map(filing => {
    if (filing.financial_year && primaryMap.has(filing.financial_year)) {
      filing.metadata.isPrimary = primaryMap.get(filing.financial_year) === filing;
    }
    return filing;
  });

  // Detect conflicts
  const conflicts = detectConflicts(markedFilings);
  warnings.push(...conflicts);

  // Detect missing values
  const missing = detectMissingValues(markedFilings);
  warnings.push(...missing);

  // Add duplicate errors
  for (const group of duplicates) {
    if (group.reason === 'identical_id_and_content') {
      // Identical duplicates are warnings
      warnings.push({
        filingId: group.ids.join(', '),
        field: 'id',
        error: `Duplicate filings detected with identical content: ${group.ids.join(', ')}`,
        severity: 'warning',
      });
    } else {
      // Same ID but different content is an error
      errors.push({
        filingId: group.ids.join(', '),
        field: 'id',
        error: `Multiple filings with same ID but different content: ${group.ids.join(', ')}`,
        severity: 'error',
      });
    }
  }

  const isValid = errors.length === 0;

  return {
    isValid,
    errors,
    warnings,
    filings: markedFilings,
    duplicates,
  };
}
