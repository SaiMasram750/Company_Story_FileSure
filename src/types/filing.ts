/**
 * Normalized filing data types
 * All financial amounts are normalized to INR
 * All dates are normalized to ISO 8601 format (YYYY-MM-DD)
 */

export interface NormalizedFiling {
  /** Unique filing identifier */
  id: string;
  /** Form type (e.g., "Accounts", "Annual return") */
  form: string;
  /** Filing date in ISO 8601 format */
  filed: string;
  /** Financial year (e.g., "2016-17") or null for non-financial filings */
  financial_year: string | null;
  /** Original filing data for evidence */
  original: Record<string, unknown>;
  /** Normalization metadata */
  metadata: {
    /** Was this filing revised or is it the latest for its year? */
    isRevised: boolean;
    /** If this year has multiple filings, was this selected as primary? */
    isPrimary: boolean;
    /** Date normalization source: 'iso' or 'dd/mm/yyyy' */
    dateFormat?: string;
    /** Financial unit used in original data */
    financialUnit?: 'rupees' | 'lakhs' | 'crores' | null;
    /** Financial data was converted to INR */
    financialNormalized: boolean;
  };
  /** Financial data - all normalized to INR */
  revenue?: number;
  profit?: number;
  /** Other numeric fields normalized to INR */
  capital_inr?: number;
  raised_inr?: number;
  amount_inr?: number;
  /** Non-financial fields */
  directors?: string[];
  shareholders?: number;
  shares?: number;
  lender?: string;
  name?: string;
  note?: string;
}

export interface ValidationError {
  filingId: string;
  field: string;
  error: string;
  severity: 'warning' | 'error';
  value?: unknown;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
  filings: NormalizedFiling[];
  duplicates: DuplicateGroup[];
}

export interface DuplicateGroup {
  /** Filing IDs that are duplicates of each other */
  ids: string[];
  /** Reason for duplication */
  reason: 'identical_id_and_content' | 'identical_id' | 'identical_content';
  /** Which filing was kept as primary */
  primaryId: string;
}

export interface FilingData {
  note?: string;
  company: string;
  filings: Array<Record<string, unknown>>;
}
