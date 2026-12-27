/**
 * Date normalization utilities
 * Supports ISO 8601 (YYYY-MM-DD) and DD/MM/YYYY formats
 * Returns ISO 8601 format (YYYY-MM-DD)
 */

export interface DateNormalizationResult {
  normalized: string;
  format: 'iso' | 'dd/mm/yyyy';
}

/**
 * Checks if a string is in ISO 8601 format (YYYY-MM-DD)
 */
function isISO8601(dateStr: string): boolean {
  const isoRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoRegex.test(dateStr)) return false;

  const [year, month, day] = dateStr.split('-');
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  const d = parseInt(day, 10);

  // Validate month and day ranges
  if (m < 1 || m > 12) return false;
  if (d < 1 || d > 31) return false;

  // Check if the date is valid
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

/**
 * Checks if a string is in DD/MM/YYYY format
 */
function isDDMMYYYY(dateStr: string): boolean {
  const ddmmyyyyRegex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!ddmmyyyyRegex.test(dateStr)) return false;

  const [day, month, year] = dateStr.split('/');
  const d = parseInt(day, 10);
  const m = parseInt(month, 10);
  const y = parseInt(year, 10);

  // Validate month and day ranges
  if (m < 1 || m > 12) return false;
  if (d < 1 || d > 31) return false;

  // Check if the date is valid
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

/**
 * Converts DD/MM/YYYY to ISO 8601 (YYYY-MM-DD)
 */
function ddmmyyyyToISO(dateStr: string): string {
  const [day, month, year] = dateStr.split('/');
  return `${year}-${month}-${day}`;
}

/**
 * Normalizes a date string to ISO 8601 format
 * Supports:
 * - ISO 8601 format (YYYY-MM-DD)
 * - DD/MM/YYYY format
 *
 * @throws {Error} If date cannot be parsed or is invalid
 */
export function normalizeDate(dateStr: unknown): DateNormalizationResult {
  if (typeof dateStr !== 'string') {
    throw new Error(`Date must be a string, got ${typeof dateStr}`);
  }

  const trimmed = dateStr.trim();

  if (isISO8601(trimmed)) {
    return {
      normalized: trimmed,
      format: 'iso',
    };
  }

  if (isDDMMYYYY(trimmed)) {
    return {
      normalized: ddmmyyyyToISO(trimmed),
      format: 'dd/mm/yyyy',
    };
  }

  throw new Error(
    `Invalid date format: "${trimmed}". Expected YYYY-MM-DD or DD/MM/YYYY`
  );
}

/**
 * Safely normalizes a date string, returning null if parsing fails
 */
export function normalizeDateSafe(dateStr: unknown): DateNormalizationResult | null {
  try {
    return normalizeDate(dateStr);
  } catch {
    return null;
  }
}

/**
 * Validates that a date string is in a supported format
 */
export function isValidDate(dateStr: unknown): boolean {
  if (typeof dateStr !== 'string') return false;
  return isISO8601(dateStr.trim()) || isDDMMYYYY(dateStr.trim());
}
