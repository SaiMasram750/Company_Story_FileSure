# React Integration Guide: useCompanyData Hook

## Overview

The `useCompanyData` hook integrates the Phase 2 normalization and validation modules into the React application. It handles loading, normalizing, validating, and exposing company filing data to all components.

**Status: ✅ Complete and tested**
- 17 integration tests passing
- All 119 tests passing
- Production build successful

---

## What Was Integrated

### Core Modules (Unchanged)
- `src/lib/currency.ts` - INR conversion
- `src/lib/normalizeDates.ts` - Date normalization
- `src/lib/normalizeFilings.ts` - Filing normalization
- `src/lib/validateFilings.ts` - Validation logic

### New React Integration
- `src/hooks/useCompanyData.ts` - Main hook
- `src/hooks/useCompanyDataHelpers.ts` - Helper hook for common patterns
- `src/components/ValidationWarnings.tsx` - Warning display component
- Updated `src/App.tsx` - Uses new hook
- Updated `src/utils.ts` - Works with normalized data

---

## useCompanyData Hook

### Purpose
Loads raw filing data, normalizes it, validates it, and exposes normalized data with helper methods.

### Hook Signature

```typescript
function useCompanyData(): UseCompanyDataReturn
```

### Return Value

```typescript
interface UseCompanyDataReturn extends UseCompanyDataState {
  // State
  company: string | null;
  filings: NormalizedFiling[];
  primaryAccounts: NormalizedFiling[];
  accountsFilings: NormalizedFiling[];
  warnings: ValidationError[];
  errors: ValidationError[];
  duplicates: DuplicateGroup[];
  isValid: boolean;
  loading: boolean;
  error: string | null;

  // Helper Methods
  getFilingsForYear(year: string): NormalizedFiling[];
  getPrimaryAccount(year: string): NormalizedFiling | null;
  isPrimaryFiling(filingId: string): boolean;
  isReady: boolean;
  getFinancialYears(): string[];
}
```

### Usage Example

```tsx
import { useCompanyData } from './hooks/useCompanyData';

function MyComponent() {
  const {
    company,
    primaryAccounts,
    warnings,
    isReady,
    error,
    loading,
    getFinancialYears,
  } = useCompanyData();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  if (!isReady) return <div>Not ready</div>;

  const years = getFinancialYears();

  return (
    <>
      {warnings.length > 0 && <ValidationWarnings warnings={warnings} />}
      <h1>{company}</h1>
      {primaryAccounts.map(account => (
        <div key={account.id}>
          {account.financial_year}: ₹{account.revenue?.toLocaleString()}
        </div>
      ))}
    </>
  );
}
```

---

## Hook Features

### 1. Data Loading
- Fetches filings from `/data/filings.json`
- Handles network errors gracefully
- Sets loading and error states

### 2. Normalization
- Applies all Phase 2 normalization
- Converts financial amounts to INR
- Normalizes dates to ISO 8601
- Preserves original data
- Tracks metadata

### 3. Validation
- Runs comprehensive validation
- Detects duplicates
- Identifies conflicts
- Finds missing values
- Reports all issues as warnings/errors

### 4. Data Selection
- Extracts primary Accounts per year
- Marks primary filings
- Collects all Accounts filings
- Separates by form type

### 5. Helper Methods
- Get filings for specific year
- Get primary account for year
- Check if filing is primary
- Get all financial years
- Extract metadata

---

## useCompanyDataHelpers Hook

Additional convenience hook for common patterns:

```typescript
function useCompanyDataHelpers() {
  // Everything from useCompanyData plus:
  
  years: string[];                           // All years with data
  latestYear: string | null;                 // Most recent year
  latestAccount: NormalizedFiling | null;    // Latest primary account
  yearsWithDuplicates: string[];             // Years that have duplicates
  yearsWithWarnings: string[];               // Years with validation warnings
  yearsDescending: string[];                 // Years sorted newest first
  yearsWithCompleteData: string[];           // Years with both revenue and profit
  
  metadata: {
    totalFilings: number;
    totalAccountsFilings: number;
    totalPrimaryAccounts: number;
    totalDuplicates: number;
    totalWarnings: number;
    totalErrors: number;
    yearsWithData: number;
    yearsWithDuplicates: number;
    yearsWithWarnings: number;
  };
  
  // Methods
  getYearData(year: string): {...}           // All data for a year
  compareYears(year1, year2): {...}          // Year-to-year comparison
}
```

### Example

```tsx
function Dashboard() {
  const {
    latestYear,
    latestAccount,
    yearsWithCompleteData,
    metadata,
    compareYears,
  } = useCompanyDataHelpers();

  return (
    <>
      <div>Latest Year: {latestYear}</div>
      <div>Total Warnings: {metadata.totalWarnings}</div>
      {latestAccount && (
        <div>Latest Revenue: ₹{latestAccount.revenue?.toLocaleString()}</div>
      )}
    </>
  );
}
```

---

## State Management

### Loading States
```
Initial → Loading
  ↓ (success) → Ready
  ↓ (error) → Error
```

### State Properties
- `loading`: true while fetching/processing
- `isReady`: true when loaded and no errors
- `error`: Error message if any
- `company`: Company name from JSON
- `filings`: All normalized filings
- `primaryAccounts`: One per financial year
- `accountsFilings`: All Accounts filings
- `warnings`: Non-blocking issues
- `errors`: Blocking issues
- `duplicates`: Duplicate filing groups
- `isValid`: true if no errors (warnings OK)

---

## Updated App Component

The main `App.tsx` now:
1. Uses `useCompanyData` hook
2. Checks loading/error states
3. Passes normalized data to components
4. Displays validation warnings
5. Calculates metrics from primary accounts

```tsx
import { useCompanyData } from './hooks/useCompanyData';

function App() {
  const { company, primaryAccounts, filings, warnings, isReady, error, loading } = useCompanyData();

  if (loading) return <LoadingState />;
  if (error || !isReady) return <ErrorState error={error || 'No data'} />;

  const metrics = calculateFinancialMetrics(primaryAccounts);
  const chartData = extractChartData(primaryAccounts);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-5xl mx-auto px-4 py-8">
        {warnings.length > 0 && <ValidationWarnings warnings={warnings} />}
        <CompanyHeader companyName={company} />
        <FinancialSummary metrics={metrics} />
        <RevenueProfitChart data={chartData} />
        <CompanyTimeline filings={filings} />
      </main>
    </div>
  );
}
```

---

## ValidationWarnings Component

Displays data quality warnings to users:

```tsx
<ValidationWarnings warnings={warnings} />
```

**Features:**
- Groups warnings by field
- Shows warning description
- Dismissible
- Non-intrusive UI
- Yellow warning colors

---

## Updated Utils Functions

The `utils.ts` file now works with both raw and normalized filings:

```typescript
// Works with both Filing[] and NormalizedFiling[]
calculateFinancialMetrics(filings);  // ✅
extractChartData(filings);           // ✅
sortFilingsByDate(filings);          // ✅

// Automatically detects if already normalized
// If normalized: uses INR value directly
// If raw: applies unit conversion
```

---

## Data Flow

```
filings.json (raw)
    ↓
useCompanyData hook
    ├─ Normalize (normalizeFilings)
    ├─ Validate (validateFilings)
    ├─ Select primary (isPrimary)
    └─ Extract helpers
    ↓
Normalized filings with metadata
    ├─ primaryAccounts (selected)
    ├─ accountsFilings (all Accounts)
    ├─ warnings (issues)
    └─ helpers (methods)
    ↓
Components receive normalized data
    ├─ FinancialSummary
    ├─ RevenueProfitChart
    ├─ CompanyTimeline
    └─ ValidationWarnings
```

---

## Testing

### Hook Tests (17 tests)
- Normalization pipeline
- Data transformation
- Helper methods
- Error handling
- Data completeness

### Integration Tests (119 total)
- Phase 2 normalization: 102 tests
- Hook integration: 17 tests

### Running Tests
```bash
npm test                 # Watch mode
npm test -- --run       # Single run
npm test -- src/hooks   # Only hook tests
```

---

## TypeScript Support

Full TypeScript support with proper types:

```typescript
import { useCompanyData } from './hooks/useCompanyData';
import type { UseCompanyDataReturn, NormalizedFiling } from './types/filing';

const data: UseCompanyDataReturn = useCompanyData();
const filing: NormalizedFiling = data.primaryAccounts[0];
```

---

## Error Handling

### Network Errors
```typescript
const { error, isReady } = useCompanyData();

if (error) {
  return <ErrorState error={error} />;
}
```

### Validation Issues
```typescript
const { warnings, errors } = useCompanyData();

if (errors.length > 0) {
  // Show errors to user
}

if (warnings.length > 0) {
  // Show warnings
}
```

### Missing Data
```typescript
const { primaryAccounts } = useCompanyData();

primaryAccounts.forEach(account => {
  if (account.revenue === undefined) {
    // Handle missing revenue
  }
});
```

---

## Performance Considerations

- Hook only runs on component mount
- Memoization of helper functions
- Efficient filtering and mapping
- No unnecessary re-renders

---

## Component Integration Patterns

### Pattern 1: Display Primary Accounts
```tsx
const { primaryAccounts } = useCompanyData();

return primaryAccounts.map(account => (
  <Card key={account.id} data={account} />
));
```

### Pattern 2: Year-Based View
```tsx
const { getFilingsForYear, getFinancialYears } = useCompanyData();

return getFinancialYears().map(year => (
  <YearCard key={year} data={getFilingsForYear(year)} />
));
```

### Pattern 3: Comparison View
```tsx
const data = useCompanyDataHelpers();
const comparison = data.compareYears('2020-21', '2021-22');

return <ComparisonChart data={comparison} />;
```

### Pattern 4: Warnings & Errors
```tsx
const { warnings, errors, isValid } = useCompanyData();

if (!isValid) {
  return <ErrorState errors={errors} />;
}

if (warnings.length > 0) {
  return <WarningBanner warnings={warnings} />;
}
```

---

## Production Checklist

✅ Code compiles without TypeScript errors
✅ All tests passing (119/119)
✅ Production build successful
✅ No console errors
✅ Error handling implemented
✅ Loading states handled
✅ Warnings displayed
✅ Documentation complete

---

## Migration Guide

If using the old approach:

**Before (Old App.tsx):**
```tsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('/data/filings.json')
    .then(r => r.json())
    .then(setData);
}, []);
```

**After (New Hook):**
```tsx
const { company, filings, loading, error } = useCompanyData();
```

---

## Troubleshooting

### Hook not loading data
- Check `/data/filings.json` exists
- Check console for fetch errors
- Verify CORS if on different domain

### Warnings not showing
- Check `warnings.length > 0`
- Use `<ValidationWarnings warnings={warnings} />`

### Normalized data not in INR
- Verify hook loaded successfully
- Check `isReady` is true
- Confirm financial amounts are defined

### Component not re-rendering
- Ensure using hook in component
- Check loading/error states
- Verify hook returns new data

---

## Next Steps

### Phase 4: Advanced Features
- Year-to-year comparison component
- Duplicate conflict resolver UI
- Audit trail viewer
- Data export functionality

### Potential Enhancements
- Caching layer for repeated loads
- Real-time data updates
- Multi-company support
- Advanced filtering UI

---

## Summary

✅ **Phase 3 Complete: React Integration**

The `useCompanyData` hook successfully integrates all Phase 2 normalization and validation logic into the React application. All components now have access to normalized, validated financial data with comprehensive error handling and helper methods.

**Files Created:**
- `src/hooks/useCompanyData.ts` - Main hook
- `src/hooks/useCompanyDataHelpers.ts` - Helper hook
- `src/components/ValidationWarnings.tsx` - Warning component
- `src/hooks/useCompanyData.test.ts` - 17 integration tests

**Tests: 119/119 Passing** | **Build: ✅ Success**

