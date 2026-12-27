/**
 * Currency normalization utilities
 * Converts all financial amounts to INR (Indian Rupees)
 * Supports: rupees, lakhs, crores
 *
 * 1 lakh = 100,000 rupees
 * 1 crore = 10,000,000 rupees = 100 lakhs
 */

export type CurrencyUnit = 'rupees' | 'lakhs' | 'crores';

export interface CurrencyConversionResult {
  normalized: number;
  unit: CurrencyUnit;
  multiplier: number;
}

/**
 * Gets the INR multiplier for a given unit
 * Returns the value that should be multiplied by the amount to get INR
 */
export function getMultiplier(unit: CurrencyUnit): number {
  switch (unit) {
    case 'rupees':
      return 1;
    case 'lakhs':
      return 100000;
    case 'crores':
      return 10000000;
    default:
      throw new Error(`Unknown currency unit: ${unit}`);
  }
}

/**
 * Checks if a value is a valid currency unit
 */
export function isValidUnit(value: unknown): value is CurrencyUnit {
  return value === 'rupees' || value === 'lakhs' || value === 'crores';
}

/**
 * Normalizes a financial amount to INR
 * @param amount - The numerical amount to convert
 * @param unit - The unit of the amount (rupees, lakhs, or crores)
 * @returns The normalized amount in INR
 * @throws {Error} If unit is invalid or amount is not a number
 */
export function convertToINR(amount: unknown, unit: unknown): CurrencyConversionResult {
  if (typeof amount !== 'number') {
    throw new Error(`Amount must be a number, got ${typeof amount}`);
  }

  if (!isValidUnit(unit)) {
    throw new Error(
      `Invalid currency unit: "${unit}". Must be one of: rupees, lakhs, crores`
    );
  }

  const multiplier = getMultiplier(unit);
  const normalized = amount * multiplier;

  return {
    normalized,
    unit,
    multiplier,
  };
}

/**
 * Safely converts a financial amount to INR
 * Returns null if conversion fails
 */
export function convertToINRSafe(
  amount: unknown,
  unit: unknown
): CurrencyConversionResult | null {
  try {
    return convertToINR(amount, unit);
  } catch {
    return null;
  }
}

/**
 * Normalizes a financial field, handling both direct INR values and unit-based conversions
 * @param value - The financial value (can be a number or already in INR)
 * @param unit - The unit (optional, may be null)
 * @returns The normalized amount in INR, or null if the value cannot be normalized
 */
export function normalizeFinancialValue(value: unknown, unit: unknown): number | null {
  // If value is not a number, we cannot normalize it
  if (typeof value !== 'number') {
    return null;
  }

  // If no unit is specified, assume it's already in rupees
  if (unit === null || unit === undefined) {
    return value;
  }

  // Try to convert using the specified unit
  const result = convertToINRSafe(value, unit);
  return result?.normalized ?? null;
}
