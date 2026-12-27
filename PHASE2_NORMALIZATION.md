# Phase 2: Financial Data Normalization and Validation

## Overview

Phase 2 implements a robust data normalization and validation pipeline for company filing data. The system ensures all financial data is consistent, traceable, and free from silent errors.

## Architecture

### Core Modules

#### 1. **Currency Normalization** (`src/lib/currency.ts`)
Converts all financial amounts to INR (Indian Rupees).

**Supported Units:**
- **Rupees** (₹): 1 rupee = 1 INR (multiplier: 1)
- **Lakhs** (₹L): 1 lakh = 100,000 rupees (multiplier: 100,000)
- **Crores** (₹Cr): 1 crore = 10,000,000 rupees (multiplier: 10,000,000)

**Features:**
- Validates unit types before conversion
- Returns conversion multipliers and original unit metadata
- Provides safe conversion functions that return null on error
- Handles mixed data (some fields already in INR)

**Examples:**
```typescript
// Lakh conversion
convertToINR(96.4, 'lakhs')  // Returns: { normalized: 9640000, unit: 'lakhs', multiplier: 100000 }

// Crore conversion
convertToINR(6.38, 'crores') // Returns: { normalized: 63800000, unit: 'crores', multiplier: 10000000 }

// Normalize financial value with unit
normalizeFinancialValue(96.4, 'lakhs')  // Returns: 9640000
normalizeFinancialValue(1840000, null)  // Returns: 1840000 (no unit = already in rupees)
```

#### 2. **Date Normalization** (`src/lib/normalizeDates.ts`)
Converts dates from multiple formats to ISO 8601 (YYYY-MM-DD).

**Supported Formats:**
- **ISO 8601**: `2017-10-28` → `2017-10-28`
- **DD/MM/YYYY**: `29/10/2019` → `2019-10-29`

**Features:**
- Validates date correctness (e.g., rejects Feb 30, invalid leap years)
- Trims whitespace
- Tracks original format in metadata
- Safe functions return null instead of throwing

**Examples:**
```typescript
normalizeDate('2017-10-28')  // { normalized: '2017-10-28', format: 'iso' }
normalizeDate('29/10/2019')  // { normalized: '2019-10-29', format: 'dd/mm/yyyy' }
normalizeDateSafe('invalid') // null
```

#### 3. **Filing Normalization** (`src/lib/normalizeFilings.ts`)
Applies all normalizations to raw filing records.

**Process:**
1. Validates required fields (id, form, filed)
2. Normalizes date to ISO 8601
3. Converts financial data to INR
4. Extracts and preserves non-financial fields
5. Tracks normalization metadata
6. Preserves original record for evidence

**Features:**
- Marks filings as revised if note contains "revised"
- Tracks which format was used for each field
- Returns normalized filings + error list
- Continues processing on errors (non-fatal)

**Data Preservation:**
Every normalized filing includes:
- `original`: Complete raw filing for audit trail
- `metadata`: Normalization details (formats, units, flags)

#### 4. **Validation & Conflict Detection** (`src/lib/validateFilings.ts`)
Detects issues and enforces business rules.

**Validations:**

**A. Duplicate Detection**
- Identifies filings with same ID
- Checks if content is identical (by financial year, form, revenue, profit)
- Returns duplicate groups with reason

**B. Revised Account Selection**
- If a filing for a year is explicitly marked "Revised": use as primary
- Otherwise: use the most recently filed for that year
- Marks the selected filing with `metadata.isPrimary = true`

**C. Conflict Detection**
- Flags when different filings for the same year have different revenue
- Flags when different filings for the same year have different profit
- These are warnings (not errors) since revision resolution handles them

**D. Missing Value Detection**
- Warnings for Accounts filings missing revenue or profit
- Does NOT fill missing data with zero
- Only checks Accounts form (other forms may not have financial data)

**E. Validation Result**
```typescript
{
  isValid: boolean,              // true if no errors (warnings OK)
  errors: ValidationError[],     // Blocking issues
  warnings: ValidationError[],   // Non-blocking issues
  filings: NormalizedFiling[],   // Processed filings
  duplicates: DuplicateGroup[]   // Duplicate information
}
```

## Data Types

### NormalizedFiling
```typescript
interface NormalizedFiling {
  id: string;
  form: string;
  filed: string;                    // ISO 8601
  financial_year: string | null;
  original: Record<string, unknown>; // Raw data
  metadata: {
    isRevised: boolean;
    isPrimary: boolean;
    dateFormat?: 'iso' | 'dd/mm/yyyy';
    financialUnit?: 'rupees' | 'lakhs' | 'crores' | null;
    financialNormalized: boolean;
  };
  // Financial fields (all in INR)
  revenue?: number;
  profit?: number;
  capital_inr?: number;
  raised_inr?: number;
  amount_inr?: number;
  // Other fields
  directors?: string[];
  shareholders?: number;
  shares?: number;
  lender?: string;
  name?: string;
  note?: string;
}
```

## Normalization Rules

### Rule 1: Normalize Financial Amounts to INR
✓ All `revenue`, `profit`, and unit-based fields are converted to INR
✓ Direct INR fields (`capital_inr`, `raised_inr`, `amount_inr`) are preserved as-is
✓ Conversion multipliers are recorded in metadata

### Rule 2: Support Multiple Units
✓ Rupees (1:1), lakhs (×100k), crores (×10M)
✓ Invalid units are rejected with clear error messages
✓ Unit information is preserved for audit trail

### Rule 3: Normalize Dates
✓ ISO 8601 and DD/MM/YYYY formats both supported
✓ Invalid dates rejected (e.g., Feb 30, non-leap-year Feb 29)
✓ Original format tracked in metadata

### Rule 4: Detect Duplicates
✓ Identical duplicates: same ID + identical content
✓ Conflicting duplicates: same ID + different content
✓ Duplicates reported but not removed (evidence preserved)

### Rule 5: Use Revised Accounts
✓ Filings marked as "Revised" are selected as primary
✓ If multiple revisions exist, most recent wins
✓ Primary flag set for decision support

### Rule 6: Preserve Original Records
✓ Every normalized filing includes the raw `original` data
✓ Allows tracing any transformation
✓ Enables rollback or correction

### Rule 7: Detect Conflicts
✓ Multiple filings for same year with different revenue = warning
✓ Multiple filings for same year with different profit = warning
✓ No automatic reconciliation (manual review required)

### Rule 8: Validate for Missing Values
✓ Missing revenue/profit in Accounts filings = warning
✓ NOT filled with zero (prevents silent errors)
✓ Allows deliberate omission (e.g., null profit)

### Rule 9: No Silent Replacement
✓ Missing data remains undefined, not 0
✓ Each missing value generates a warning
✓ Consumer must explicitly handle missing values

### Rule 10: No Interpolation
✓ Financial years not filled between existing entries
✓ No assumptions about missing years
✓ User must provide data for all years needed

## Test Results

### Unit Tests: 102 Tests Passing

#### Currency Normalization (25 tests)
- ✓ Unit multiplier calculations
- ✓ Conversion accuracy (rupees, lakhs, crores)
- ✓ Decimal value handling
- ✓ Zero and negative values
- ✓ Error handling for invalid units
- ✓ Safe conversion functions

#### Date Normalization (23 tests)
- ✓ ISO 8601 format parsing
- ✓ DD/MM/YYYY format parsing
- ✓ Date validation (invalid days/months/leap years)
- ✓ Format detection
- ✓ Whitespace trimming
- ✓ Error messages

#### Filing Normalization (16 tests)
- ✓ Full filing normalization
- ✓ Financial data conversion
- ✓ Revised filing detection
- ✓ Metadata generation
- ✓ Original data preservation
- ✓ Required field validation
- ✓ Batch normalization with error handling

#### Filing Validation (15 tests)
- ✓ Duplicate detection (identical and conflicting)
- ✓ Revised account selection
- ✓ Primary filing assignment
- ✓ Conflict detection (revenue/profit)
- ✓ Missing value detection
- ✓ Validation result generation

#### Integration Tests (23 tests)
- ✓ Complete pipeline with real data
- ✓ All 10 requirements compliance
- ✓ Error message accuracy
- ✓ Batch processing
- ✓ Mixed format handling

## Usage Example

```typescript
import { normalizeFilings } from './lib/normalizeFilings';
import { validateFilings } from './lib/validateFilings';

// 1. Raw filing data (unchanged from source)
const rawFilings = [
  {
    id: 'S1081',
    form: 'Accounts',
    filed: '29/10/2019',              // DD/MM/YYYY format
    financial_year: '2018-19',
    unit: 'lakhs',                     // Lakh units
    revenue: 214.7,
    profit: 18.2,
  },
  {
    id: 'S1081',
    form: 'Accounts',
    filed: '2019-10-29',              // ISO format
    financial_year: '2018-19',
    unit: 'lakhs',
    revenue: 214.7,
    profit: 18.2,
  },
  {
    id: 'S1171',
    form: 'Accounts',
    filed: '2022-12-15',
    financial_year: '2021-22',
    unit: 'lakhs',
    revenue: 412.9,
    profit: 29.8,
    note: 'Revised',
  },
];

// 2. Normalize
const { normalized, errors } = normalizeFilings(rawFilings);
// errors.length === 0 (all normalized successfully)

// 3. Validate
const result = validateFilings(normalized);

// Results:
// - result.filings[0].filed === '2019-10-29' (normalized date)
// - result.filings[0].revenue === 21470000 (214.7 × 100000)
// - result.filings[0].metadata.dateFormat === 'dd/mm/yyyy'
// - result.duplicates.length === 1 (identical content, same ID)
// - result.filings[1].metadata.isPrimary === true (most recent for 2018-19)
// - result.filings[2].metadata.isPrimary === true (explicitly revised)
// - result.warnings includes duplicate notice
// - result.isValid === true (no errors, only warnings)
```

## Error Handling

### Validation Errors (Blocking)
- Same filing ID with different content
- Invalid date format
- Missing required fields

### Validation Warnings (Non-blocking)
- Identical duplicates detected
- Conflicting revenue/profit values
- Missing revenue or profit fields
- Multiple revisions

### Examples

**Invalid Date Format:**
```typescript
// Input: filed: 'invalid-date'
// Error: Invalid date format: "invalid-date". Expected YYYY-MM-DD or DD/MM/YYYY
```

**Missing Required Field:**
```typescript
// Input: { form: 'Accounts', filed: '2020-01-01' }  // Missing 'id'
// Error: Filing must have a valid string id
```

**Unknown Unit:**
```typescript
// Input: { unit: 'millions', revenue: 100 }
// Error: Invalid currency unit: "millions". Must be one of: rupees, lakhs, crores
```

## Compliance Checklist

- ✓ Requirement 1: Normalize all financial amounts to INR
- ✓ Requirement 2: Support rupees, lakhs, and crores
- ✓ Requirement 3: Normalize ISO and DD/MM/YYYY dates
- ✓ Requirement 4: Detect duplicate filings by ID and content
- ✓ Requirement 5: Detect revised accounts
- ✓ Requirement 6: Use explicitly revised accounts as primary record
- ✓ Requirement 7: Preserve original records for evidence
- ✓ Requirement 8: Detect conflicting filings and missing values
- ✓ Requirement 9: Do not silently replace missing data with zero
- ✓ Requirement 10: Do not interpolate missing financial years

## Files Created

```
src/
  types/
    └─ filing.ts                 # Type definitions
  lib/
    ├─ currency.ts               # INR conversion
    ├─ normalizeDates.ts          # Date normalization
    ├─ normalizeFilings.ts        # Filing normalization
    ├─ validateFilings.ts         # Validation logic
    ├─ currency.test.ts           # 25 currency tests
    ├─ normalizeDates.test.ts     # 23 date tests
    ├─ normalizeFilings.test.ts   # 16 normalization tests
    ├─ validateFilings.test.ts    # 15 validation tests
    └─ integration.test.ts        # 23 integration tests
```

## Next Steps (Phase 3)

- Integration with React UI components
- Display normalized financial data
- Show data quality warnings
- Audit trail visualization
- Comparison view for revised accounts

