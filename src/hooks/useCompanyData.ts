import { useState, useEffect } from 'react';
import { normalizeFilings } from '../lib/normalizeFilings';
import { validateFilings } from '../lib/validateFilings';
import type { NormalizedFiling, ValidationResult, DuplicateGroup, FilingData } from '../types/filing';

/**
 * Hook state for company data loading and processing
 */
export interface UseCompanyDataState {
  /** Original company name from filings.json */
  company: string | null;

  /** All normalized filings */
  filings: NormalizedFiling[];

  /** Accounts filings selected as primary (one per financial year) */
  primaryAccounts: NormalizedFiling[];

  /** All filings with financial data (Accounts form) */
  accountsFilings: NormalizedFiling[];

  /** Validation warnings (non-blocking issues) */
  warnings: ValidationResult['warnings'];

  /** Validation errors (blocking issues) */
  errors: ValidationResult['errors'];

  /** Groups of duplicate filings detected */
  duplicates: DuplicateGroup[];

  /** Overall validation status */
  isValid: boolean;

  /** Loading state */
  loading: boolean;

  /** Error message if loading/validation fails */
  error: string | null;
}

/**
 * Hook return type with helper methods
 */
export interface UseCompanyDataReturn extends UseCompanyDataState {
  /** Get all filings for a specific financial year */
  getFilingsForYear(year: string): NormalizedFiling[];

  /** Get the primary account for a specific financial year */
  getPrimaryAccount(year: string): NormalizedFiling | null;

  /** Check if a filing is marked as primary */
  isPrimaryFiling(filingId: string): boolean;

  /** Check if data was successfully loaded and validated */
  isReady: boolean;

  /** Get all unique financial years in the data */
  getFinancialYears(): string[];
}

/**
 * Loads and normalizes company filing data with validation
 *
 * This hook:
 * 1. Fetches filings.json from public/data directory
 * 2. Normalizes all financial amounts to INR
 * 3. Normalizes all dates to ISO 8601
 * 4. Runs comprehensive validation
 * 5. Selects primary Accounts filings per year
 * 6. Exposes normalized data and metadata
 *
 * @returns {UseCompanyDataReturn} Company data with helpers and state
 *
 * @example
 * ```tsx
 * const { primaryAccounts, warnings, isReady, error } = useCompanyData();
 *
 * if (!isReady) return <LoadingState />;
 * if (error) return <ErrorState error={error} />;
 *
 * return (
 *   <>
 *     {warnings.map(w => <WarningBanner key={w.filingId} {...w} />)}
 *     {primaryAccounts.map(account => (
 *       <FinancialCard key={account.id} filing={account} />
 *     ))}
 *   </>
 * );
 * ```
 */
export function useCompanyData(): UseCompanyDataReturn {
  const [state, setState] = useState<UseCompanyDataState>({
    company: null,
    filings: [],
    primaryAccounts: [],
    accountsFilings: [],
    warnings: [],
    errors: [],
    duplicates: [],
    isValid: false,
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function loadAndProcessData() {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));

        // 1. Load raw data
        const response = await fetch('/data/filings.json');
        if (!response.ok) {
          throw new Error(`Failed to load filings data: ${response.statusText}`);
        }

        const rawData: FilingData = await response.json();

        // 2. Normalize filings
        const { normalized, errors: normalizationErrors } = normalizeFilings(
          rawData.filings
        );

        if (normalizationErrors.length > 0) {
          throw new Error(
            `Failed to normalize filings: ${normalizationErrors
              .map(e => `${e.filing.id}: ${e.error}`)
              .join('; ')}`
          );
        }

        // 3. Validate filings
        const validationResult = validateFilings(normalized);

        // 4. Extract primary accounts (one per financial year)
        const primaryAccounts = validationResult.filings.filter(
          f => f.form === 'Accounts' && f.metadata.isPrimary
        );

        // 5. Extract all Accounts filings (for reference)
        const accountsFilings = validationResult.filings.filter(f => f.form === 'Accounts');

        setState({
          company: rawData.company,
          filings: validationResult.filings,
          primaryAccounts,
          accountsFilings,
          warnings: validationResult.warnings,
          errors: validationResult.errors,
          duplicates: validationResult.duplicates,
          isValid: validationResult.isValid,
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setState(prev => ({
          ...prev,
          loading: false,
          error: errorMessage,
          filings: [],
          primaryAccounts: [],
          accountsFilings: [],
          warnings: [],
          errors: [],
          duplicates: [],
          isValid: false,
        }));
      }
    }

    loadAndProcessData();
  }, []);

  // Helper methods
  const getFilingsForYear = (year: string): NormalizedFiling[] => {
    return state.filings.filter(f => f.financial_year === year);
  };

  const getPrimaryAccount = (year: string): NormalizedFiling | null => {
    const primary = state.primaryAccounts.find(f => f.financial_year === year);
    return primary || null;
  };

  const isPrimaryFiling = (filingId: string): boolean => {
    return state.primaryAccounts.some(f => f.id === filingId);
  };

  const getFinancialYears = (): string[] => {
    const years = new Set<string>();
    state.filings.forEach(f => {
      if (f.financial_year) {
        years.add(f.financial_year);
      }
    });
    // Sort years chronologically
    return Array.from(years).sort();
  };

  const isReady = !state.loading && !state.error;

  return {
    ...state,
    getFilingsForYear,
    getPrimaryAccount,
    isPrimaryFiling,
    isReady,
    getFinancialYears,
  };
}
