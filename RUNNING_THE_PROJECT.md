# Running CompanyBrief - Step-by-Step Guide

## Current Status
✅ Development server running on http://localhost:5173/
✅ All 170 tests passing
✅ Production build verified (706 KB optimized)
✅ Project ready for use

---

## Step 1: Install Dependencies

```bash
cd d:\CompanyBrief
npm install
```

**Expected Output:**
```
up to date, audited 160 packages in 23s
29 packages are looking for funding
```

**Status:** ✅ Complete (dependencies already installed)

---

## Step 2: Start Development Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v8.4.6  ready in 644 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

**To Access:**
- Open your browser to: http://localhost:5173/
- Application loads with hot-reload enabled
- Changes to code automatically reflect in browser

**Status:** ✅ Running (TerminalId: 2)

---

## Step 3: Run Tests

In a new terminal:

```bash
npm test -- --run
```

**Expected Output:**
```
Test Files  8 passed (8)
     Tests  170 passed (170)
  Duration  1.02s
```

**Test Files:**
1. ✅ normalizeFilings.test.ts (16 tests)
2. ✅ normalizeDates.test.ts (23 tests)
3. ✅ currency.test.ts (25 tests)
4. ✅ validateFilings.test.ts (15 tests)
5. ✅ calculations.test.ts (37 tests)
6. ✅ generateInsights.test.ts (14 tests)
7. ✅ integration.test.ts (23 tests)
8. ✅ useCompanyData.test.ts (17 tests)

**To run in watch mode** (auto-rerun on changes):
```bash
npm test
```

**Status:** ✅ All Tests Passing

---

## Step 4: Build for Production

In a new terminal:

```bash
npm run build
```

**Expected Output:**
```
vite v8.4.6 building client environment for production...
✓ 2860 modules transformed.
dist/index.html                   0.45 kB │ gzip:   0.29 kB
dist/assets/index-0ZKsDmd4.css    6.44 kB │ gzip:   1.62 kB
dist/assets/index-CJ1Tyos_.js   706.52 kB │ gzip: 204.64 kB
✓ built in 931ms
```

**Output Directory:** `dist/`

**Build Artifacts:**
- `dist/index.html` – Main entry point
- `dist/assets/index-*.css` – Minified styles
- `dist/assets/index-*.js` – Minified JavaScript (706 KB)
- `dist/data/filings.json` – Financial data
- `dist/favicon.svg` – Favicon

**Status:** ✅ Production Build Ready

---

## Step 5: Verify TypeScript Compilation

TypeScript is checked automatically during build. If there are errors:

```bash
npx tsc -b
```

**Expected Output:**
```
(no errors)
```

**Status:** ✅ 0 TypeScript Errors

---

## Step 6: Access the Application

### From Development Server
1. Open browser: http://localhost:5173/
2. App loads automatically with:
   - Validation warnings (if any)
   - Company name: Tarangini Packaging Private Limited
   - Navigation tabs (Story, Explorer, Evidence, Anomalies)
   - One-Minute Story button

### From Production Build
1. After running `npm run build`, contents of `dist/` are production-ready
2. Can be deployed to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting

---

## Step 7: Explore Features

### Tab 1: Financial Story
- Original Phase 4 view
- Key figures display
- Financial insights
- Anomalies summary
- Reporting period info
- Filings reviewed count

### Tab 2: Interactive Explorer
- Recharts visualization (revenue + profit bars)
- Year-by-year metrics
- Year selector dropdown
- Detailed metrics panel
- Filing status badges (PRIMARY, REVISED)
- Profit margin calculation

### Tab 3: Evidence Explorer
- Search filings by ID
- Filter by financial year
- Filter by form type
- Filing list with badges
- Detail view with original JSON
- Metadata display

### Tab 4: Anomaly Audit
- 5 documented anomalies:
  1. S1081 Duplicate (identical ID and content)
  2. S1171 Revised (revised FY 2021-22 accounts)
  3. Missing FY 2020-21 (gap in data)
  4. Low FY 2023-24 Revenue (60%+ decline)
  5. Loan Chronology (repayment before registration)
- Severity levels (critical, warning, info)
- Data points and handling decisions
- Impact on analysis

### One-Minute Story Button
- Blue gradient button in header
- Opens modal with factual narrative
- Company journey from founding
- Peak revenue and profit
- Average profit margin
- Anomaly count

---

## Step 8: Stop Development Server (When Done)

To stop the dev server:

```bash
# In the terminal, press Ctrl+C
# Or use the control_pwsh_process tool:
# tool_call: action="stop", terminalId="2"
```

---

## Project Structure

```
CompanyBrief/
├── src/
│   ├── App.tsx                      # Main app with tabs
│   ├── components/                  # 15 React components
│   ├── pages/                       # Explorer pages
│   ├── lib/                         # Data processing libraries
│   ├── hooks/                       # React hooks
│   ├── types/                       # TypeScript types
│   └── utils.ts                     # Utility functions
├── public/
│   └── data/
│       └── filings.json             # 20 sample filings
├── dist/                            # Production build output
├── tests/                           # Test files
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
└── README.md                        # Full documentation
```

---

## Troubleshooting

### Issue: "filings.json not found"
**Solution:** Make sure `public/data/filings.json` exists
```bash
ls public/data/filings.json  # Should exist
```

### Issue: Port 5173 already in use
**Solution:** Use a different port
```bash
npm run dev -- --port 5174
```

### Issue: Tests failing
**Solution:** Clear cache and reinstall
```bash
rm -r node_modules package-lock.json
npm install
npm test -- --run
```

### Issue: Build errors
**Solution:** Check TypeScript errors first
```bash
npx tsc -b  # Shows all type errors
npm run build  # Builds and shows any other errors
```

### Issue: Chart not displaying
**Solution:** Check browser console for errors
- Open DevTools (F12)
- Look for red errors in Console tab
- Verify filings.json loaded successfully

---

## Development Workflow

### Edit Component
1. Edit a file in `src/`
2. Save the file (Ctrl+S)
3. Browser automatically reloads (HMR)
4. See your changes instantly

### Add a Test
1. Create `.test.ts` file or edit existing one
2. Add test cases using `describe()` and `it()`
3. Save file
4. Tests run automatically in watch mode

### Add New Feature
1. Create component in `src/components/` or `src/pages/`
2. Add TypeScript types if needed
3. Import in App.tsx or other components
4. Add tests for new logic
5. Build and verify

### Update Data
1. Edit `public/data/filings.json`
2. App reloads automatically
3. Tests verify data integrity
4. Rebuild to update production version

---

## Key Commands Summary

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server (port 5173) |
| `npm test` | Run tests in watch mode |
| `npm test -- --run` | Run tests once (CI mode) |
| `npm run build` | Build production bundle |
| `npx tsc -b` | Check TypeScript types |
| `npm run preview` | Preview production build locally |

---

## Performance Tips

- **Dev Server:** Hot reload means changes appear instantly
- **Tests:** 170 tests run in ~1 second
- **Build:** Production build takes ~1 second
- **Chart:** Renders smoothly with 20 years of data
- **Search:** Instant filtering with no lag

---

## Next Steps

1. **Local Development**
   ```bash
   npm run dev  # Start dev server
   npm test     # Run tests in watch mode
   ```

2. **Testing Changes**
   - Edit code in `src/`
   - See changes instantly in browser
   - Tests run automatically
   - Build succeeds if no errors

3. **Deployment**
   ```bash
   npm run build  # Create dist/
   # Push to Vercel, Netlify, or GitHub Pages
   ```

---

## Verification Checklist

✅ Dependencies installed: `npm install` complete
✅ Dev server running: http://localhost:5173/
✅ Tests passing: 170/170 ✓
✅ Build successful: 706 KB optimized
✅ TypeScript clean: 0 errors
✅ All features working:
   - Tab navigation ✓
   - Financial Explorer ✓
   - Evidence Explorer ✓
   - Anomaly Audit ✓
   - One-Minute Story ✓
✅ Responsive design: 375px–1920px ✓
✅ Data integrity: No hardcoding, negatives preserved ✓

---

## Questions or Issues?

- Check README.md for comprehensive documentation
- Review PHASE5_COMPLETION.md for feature details
- Check DEPLOYMENT_CHECKLIST.md for deployment guide
- Look at test files for usage examples

---

**CompanyBrief is ready to run! 🚀**

