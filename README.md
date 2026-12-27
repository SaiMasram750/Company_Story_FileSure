# CompanyBrief: Financial Storytelling for Tarangini Packaging

A React + TypeScript + Vite web application that transforms raw financial filing data into interactive financial narratives. CompanyBrief normalizes messy company financial records, validates data integrity, generates insights, and presents them through interactive explorers and audit trails.

## Features

### Phase 1-4: Data Processing & Normalization (170 tests ✓)
- **Filing Normalization**: Converts multi-format financial data (rupees, lakhs, crores) to standardized INR values
- **Date Normalization**: Handles multiple date formats (ISO 8601, DD/MM/YYYY) consistently
- **Currency Conversion**: Automatic unit conversion with preservation of negative values
- **Data Validation**: Detects duplicates, revised filings, missing data, and conflicting information
- **Primary Filing Selection**: Intelligent selection of primary accounts per financial year (favoring revised filings)
- **Growth Calculations**: Year-over-year revenue/profit growth with anomaly detection

### Phase 5: Interactive Exploration & Audit
- **Interactive Financial Explorer**: 
  - Year-by-year revenue/profit chart (Recharts ComposedChart)
  - Drill-down view: Select any year to see detailed metrics and related account filings
  - Filing status badges (PRIMARY, REVISED) for transparency
  - Profit margin visualization
  
- **Evidence Explorer**:
  - Search filings by ID
  - Filter by financial year and form type
  - View original + normalized financial data side-by-side
  - Display metadata (isPrimary, isRevised, unit, format)
  - Toggle raw JSON view for verification

- **Anomaly Audit Trail**:
  - Detailed documentation of 5 known dataset anomalies:
    - **S1081 Duplicate**: Identical ID and content (data integrity issue)
    - **S1171 Revised**: Revised accounts for FY 2021-22 vs original S1166
    - **Missing FY 2020-21**: Gap in reported data (1 year with no accounts)
    - **Low FY 2023-24 Revenue**: Sharp decline from prior year (potential business challenge)
    - **Loan Chronology**: S1190 (repaid) filed before S1102 (registered)
  - For each anomaly: description, source filings, data points, handling decision, impact
  - Severity levels (critical, warning, info)
  
- **One-Minute Story**:
  - Modal with factual financial narrative
  - Company journey from incorporation through latest year
  - Peak revenue/profit with timeline
  - Average profit margin over reporting period
  - Anomaly count reference
  - All data sourced from filings—no fabrication or speculation

- **Tabbed Navigation**:
  - Financial Story (original Phase 4 view)
  - Interactive Explorer (chart + drill-down)
  - Evidence Explorer (filing search/detail)
  - Anomaly Audit (detailed issue documentation)

### Data Integrity Features
- **No Interpolation**: Missing years shown as gaps, never filled with zero or averaged data
- **Negative Value Preservation**: Losses are preserved exactly as reported
- **Original Data Preservation**: All filing records stored with `.original` field for audit trail
- **Metadata Tracking**: Every filing tagged with isPrimary, isRevised, dateFormat, financialUnit, normalizationStatus
- **Validation Reports**: Complete warnings/errors log visible in UI

## Project Structure

```
CompanyBrief/
├── src/
│   ├── App.tsx                      # Main app with tab navigation
│   ├── main.tsx                     # React entry point
│   ├── components/
│   │   ├── StoryLayout.tsx          # Phase 4: Main financial story view
│   │   ├── CompanyHeader.tsx        # Company info header
│   │   ├── CompanyTimeline.tsx      # Timeline of key events
│   │   ├── MetricCard.tsx           # Reusable metric display
│   │   ├── GrowthInsights.tsx       # Year-on-year growth analysis
│   │   ├── RevenueProfitChart.tsx   # Phase 4 chart component
│   │   ├── AnomalyPanel.tsx         # Phase 4 anomaly summary
│   │   ├── ValidationWarnings.tsx   # Validation error/warning display
│   │   ├── AnomalyAuditTrail.tsx    # Phase 5: Detailed anomaly docs
│   │   ├── OneMinuteStory.tsx       # Phase 5: Narrative modal
│   │   ├── LoadingState.tsx         # Loading UI
│   │   └── ErrorState.tsx           # Error UI
│   ├── pages/
│   │   ├── Explorer.tsx             # Phase 5: Interactive chart + drill-down
│   │   └── EvidenceExplorer.tsx     # Phase 5: Filing search/detail
│   ├── lib/
│   │   ├── normalizeFilings.ts      # Filing normalization logic
│   │   ├── currency.ts              # Unit conversion (rupees/lakhs/crores → INR)
│   │   ├── normalizeDates.ts        # Date format normalization
│   │   ├── validateFilings.ts       # Data validation & duplicate detection
│   │   ├── calculations.ts          # Growth calculations & year metrics
│   │   └── generateInsights.ts      # Financial narrative generation
│   ├── hooks/
│   │   └── useCompanyData.ts        # React hook: loads & processes filings
│   ├── types/
│   │   ├── filing.ts                # NormalizedFiling, ValidationResult types
│   │   └── storytelling.ts          # FinancialNarrative, YearMetrics types
│   ├── utils.ts                     # formatINR, formatPercentage helpers
│   └── data/
│       └── (filings.json in public/)
├── public/
│   └── data/
│       └── filings.json             # 20 sample filings for Tarangini Packaging
├── tests/
│   └── src/lib/
│       ├── normalizeFilings.test.ts (16 tests)
│       ├── normalizeDates.test.ts   (23 tests)
│       ├── currency.test.ts         (25 tests)
│       ├── validateFilings.test.ts  (15 tests)
│       ├── calculations.test.ts     (37 tests)
│       ├── generateInsights.test.ts (14 tests)
│       ├── integration.test.ts      (23 tests)
│       └── hooks/useCompanyData.test.ts (17 tests)
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Dependencies & scripts
```

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast dev/build
- **Recharts** for interactive financial charts
- **Lucide React** for UI icons
- **Vitest** for unit testing
- **Tailwind CSS** for styling (embedded in JSX classes)

## Test Coverage

- **170 tests** across 8 test files, all passing ✓
- 0 TypeScript errors
- Production build: 706 KB (gzipped: 204 KB)

### Test Files
- `normalizeFilings.test.ts`: 16 tests for filing normalization
- `normalizeDates.test.ts`: 23 tests for date parsing
- `currency.test.ts`: 25 tests for unit conversions
- `validateFilings.test.ts`: 15 tests for validation logic
- `calculations.test.ts`: 37 tests for growth/metrics calculations
- `generateInsights.test.ts`: 14 tests for narrative generation
- `integration.test.ts`: 23 tests end-to-end flow
- `useCompanyData.test.ts`: 17 tests for data hook

## Setup & Installation

### Prerequisites
- Node.js 18+ (npm or pnpm)

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens `http://localhost:5173` with hot-reload enabled.

### Run Tests
```bash
npm test                # Watch mode
npm test -- --run       # Single run (CI mode)
```

### Build for Production
```bash
npm run build
```
Outputs optimized bundle to `dist/` directory.

## Responsive Design

Tested and optimized for:
- **Mobile**: 375px, 430px (iPhone SE, 14 Pro)
- **Tablet**: 768px (iPad)
- **Laptop**: 1366px (1366x768)
- **Desktop**: 1920px (Full HD)

All UI components use Tailwind CSS breakpoints:
- `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px)

## Data Structure

### Input: filings.json
Raw filing records with mixed formats:
- Multiple date formats (ISO, DD/MM/YYYY)
- Mixed financial units (rupees, lakhs, crores)
- Duplicate IDs, revised filings, missing years
- Non-financial filings (incorporation, director changes, loans)

### Processing Pipeline
1. **normalizeFilings()**: Convert to standard structure
2. **validateFilings()**: Check integrity, mark primary
3. **getAllYearMetrics()**: Calculate revenue/profit per year
4. **calculateGrowth()**: YoY growth rates
5. **generateFinancialNarrative()**: Create story

### Output: NormalizedFiling (in Memory)
```typescript
{
  id: "S1081",
  form: "Accounts",
  filed: "2019-10-29",
  financial_year: "2018-19",
  revenue: 2147000,        // All amounts normalized to INR
  profit: 182000,
  original: { ... },       // Original data preserved
  metadata: {
    isPrimary: true,
    isRevised: false,
    dateFormat: "iso",
    financialUnit: "lakhs",
    financialNormalized: true
  }
}
```

## API & Key Functions

### Data Processing Libraries
- `normalizeFilings(filings)` → Standardizes all filing data
- `validateFilings(filings)` → Checks for errors/warnings, marks primary filings
- `calculateGrowth(metrics)` → Computes YoY growth rates
- `getAllYearMetrics(filings)` → Aggregates metrics per year
- `generateFinancialNarrative(accounts, company)` → Generates story

### React Hooks
- `useCompanyData()` → Loads, processes, and validates filings in one hook

### Utility Functions
- `formatINR(value)` → Formats numbers as currency (₹1,00,000)
- `formatPercentage(value)` → Formats decimals as percentages (12.5%)
- `convertToINR(amount, unit)` → Converts lakhs/crores to rupees

### UI Components
- `<Explorer />` – Interactive chart + year drill-down
- `<EvidenceExplorer />` – Filing search/detail view
- `<AnomalyAuditTrail />` – Detailed anomaly documentation
- `<OneMinuteStory />` – Narrative modal
- `<StoryLayout />` – Original Phase 4 story view

## Deployment

### Vercel (Recommended)
1. Push code to GitHub/GitLab/Bitbucket
2. Connect repo to Vercel: https://vercel.com/import
3. Framework: "Vite"
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy!

### Netlify
1. Push code to Git repository
2. Connect via Netlify: https://app.netlify.com/start
3. Build Command: `npm run build`
4. Publish Directory: `dist`
5. Deploy!

### Manual Static Hosting
```bash
npm run build
# Upload contents of dist/ to any static host (AWS S3, GitHub Pages, etc.)
```

## Known Dataset Anomalies

The filings.json contains 5 intentional anomalies for demonstration:

| Anomaly | Filing(s) | Type | Severity | Handling |
|---------|-----------|------|----------|----------|
| S1081 Duplicate | S1081 (x2) | Identical ID & content | Critical | First occurrence kept as primary |
| S1171 Revised | S1166, S1171 | Revised FY 2021-22 | Warning | Revised (S1171) selected as primary |
| Missing 2020-21 | (gap) | No accounts filed | Info | Shown as gap in chart/data |
| Low 2023-24 Revenue | S1239 | 60%+ decline from prior year | Warning | Flagged but not corrected |
| Loan Chronology | S1190, S1102 | Repaid filed before registered | Critical | Flagged but not corrected |

Each is explained in detail in the **Anomaly Audit Trail** tab with:
- Original data points
- Filing references
- Handling decision
- Impact on analysis

## Development Workflow

### Adding a New Filing Form
1. Add test case to `integration.test.ts` with sample data
2. Extend `normalizeFilings()` if new units or fields
3. Update `calculateGrowth()` if needed for new metrics
4. Run `npm test -- --run` to verify
5. Add UI to display in `StoryLayout` or `Explorer`

### Modifying Validation Rules
1. Update `validateFilings()` logic
2. Add test cases to `validateFilings.test.ts`
3. Ensure tests pass: `npm test -- --run`
4. UI automatically picks up warnings via `useCompanyData` hook

### Adding New Anomalies to Audit Trail
1. Edit `src/components/AnomalyAuditTrail.tsx`
2. Add logic to detect anomaly using filing data
3. Create detailed `AnomalyDetail` object with all metadata
4. Run tests to ensure no regressions
5. Manual test in UI

## Performance

- **Dev Build**: ~1.1s with Vite
- **Production Build**: ~3.15s including optimization
- **Chart Rendering**: Smooth with 20 years of data (Recharts ComposedChart)
- **Search/Filter**: Instant on 20 filings (EvidenceExplorer)
- **Bundle Size**: 706 KB total, 204 KB gzipped

## Troubleshooting

### "No company data available" Error
- Check `public/data/filings.json` exists
- Verify JSON syntax is valid
- Clear browser cache and reload

### Chart Not Displaying
- Ensure filings have `financial_year` and revenue/profit values
- Check browser console for Recharts warnings
- Try different year selection

### Tests Failing
```bash
npm test -- --run
# Check test output for details
# Most common: npm install missing dependencies
```

### Build Errors
```bash
npm run build
# Check TypeScript errors first (tsc -b)
# Then check Vite build output
```

## Security & Data Privacy

- All processing happens **client-side** in the browser
- No data is sent to external servers
- Filings data is loaded from local `public/data/filings.json`
- No authentication or database required
- Safe to run on any static hosting platform

## Future Enhancements

- [ ] Export financial reports as PDF
- [ ] Multi-company comparison dashboard
- [ ] Ratio analysis (debt-to-equity, ROI, etc.)
- [ ] Predictive trend analysis
- [ ] Dark mode toggle
- [ ] Multi-language support (Hindi, regional languages)

## License

MIT (or project-specific)

## Author

Built for Tarangini Packaging Private Limited

