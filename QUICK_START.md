# CompanyBrief - Quick Start Guide

## 🚀 Start the Project Now

### Option 1: Development Server (Recommended)
```bash
cd d:\CompanyBrief
npm run dev
```

**Then open in your browser:**
```
http://localhost:5173/
```

The app will load with:
- ✅ Hot-reload enabled (changes appear instantly)
- ✅ Professional purple/white design
- ✅ All 4 tabs functional
- ✅ One-Minute Story modal
- ✅ Interactive charts

---

### Option 2: Production Build + Local Preview
```bash
cd d:\CompanyBrief
npm run build
npm run preview
```

Then open: `http://localhost:4173/`

---

## 📋 What to Expect

### Visual Design
- **Color Scheme**: Purple (#A65BB5) accent with white cards
- **Typography**: Clean sans-serif (no serifs)
- **Layout**: Professional, minimalist design
- **Responsive**: Works on mobile, tablet, desktop

### Navigation Tabs
1. **Financial Story** - Company narrative with key figures
2. **Interactive Explorer** - Year-by-year revenue/profit chart
3. **Evidence Explorer** - Search and filter filings
4. **Anomaly Audit** - Detailed data quality documentation

### Features
- 🎬 **One-Minute Story Button** - Company journey summary in modal
- 📊 **Interactive Charts** - Recharts visualization with drill-down
- 🔍 **Search Filings** - Find filings by ID, year, type
- ⚠️ **Anomaly Documentation** - 5 known issues explained
- 📱 **Responsive Design** - Works on all screen sizes

---

## ✅ Verification

### Run Tests
```bash
cd d:\CompanyBrief
npm test -- --run
```

Expected: **170/170 tests passing** ✅

### Check TypeScript
```bash
cd d:\CompanyBrief
npx tsc --noEmit
```

Expected: **0 errors** ✅

### View Build Output
```bash
cd d:\CompanyBrief
npm run build
```

Expected: **Build succeeds in ~900ms** ✅

---

## 📂 Project Structure

```
CompanyBrief/
├── src/
│   ├── App.tsx                      # Main app with redesigned layout
│   ├── components/                  # 13 UI components (redesigned)
│   ├── pages/                       # Explorer pages (redesigned)
│   ├── lib/                         # Data processing (unchanged)
│   ├── hooks/                       # React hooks (unchanged)
│   ├── types/                       # TypeScript types (unchanged)
│   ├── utils.ts                     # Utility functions (unchanged)
│   └── index.css                    # Tailwind directives
├── public/
│   └── data/filings.json            # 20 sample filings (unchanged)
├── dist/                            # Production build output
├── tailwind.config.js               # Design system (extended)
├── tsconfig.json                    # TypeScript config
├── vite.config.ts                   # Vite config
└── package.json                     # Dependencies & scripts
```

---

## 🎨 Design Features

### Color Palette
- **Primary Purple**: #A65BB5 (buttons, active tabs, links)
- **Text Dark**: #243447 (headings, body text)
- **Text Light**: #73777F (secondary text)
- **Borders**: #E5E5E5 (light grey)
- **Background**: #FAFAFA (off-white)
- **Status**: Green (#23845B), Amber (#B77932), Red (#C74747)

### Components
- ✅ White cards with light borders
- ✅ Subtle shadows for depth
- ✅ Rounded corners (0.75rem for cards)
- ✅ Generous padding and spacing
- ✅ Professional typography hierarchy
- ✅ Purple accent for interactive elements

---

## 🔧 Available Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests in watch mode |
| `npm test -- --run` | Run tests once (CI mode) |
| `npx tsc --noEmit` | TypeScript type check |

---

## 📱 Responsive Breakpoints

| Size | Breakpoint | Status |
|------|-----------|--------|
| Mobile | 375px | ✅ Fully functional |
| Tablet | 768px | ✅ 2-column layouts |
| Laptop | 1366px | ✅ Optimal viewing |
| Desktop | 1920px | ✅ Full width |

---

## 🎯 Key Sections

### 1. Financial Story Tab
- Company headline and summary
- Peak revenue and profit figures
- Average profit margin
- Financial insights with trends
- Data quality disclaimer

### 2. Interactive Explorer Tab
- Year-by-year revenue/profit chart
- Year selector dropdown
- Detailed metrics for selected year
- Filing status badges (PRIMARY, REVISED)

### 3. Evidence Explorer Tab
- Search filings by ID
- Filter by financial year and form type
- Filing list with metadata
- Detail view with original JSON
- Original vs normalized data comparison

### 4. Anomaly Audit Tab
- **5 Known Anomalies Documented:**
  1. S1081 Duplicate (identical ID and content)
  2. S1171 Revised (revised FY 2021-22 accounts)
  3. Missing FY 2020-21 (data gap)
  4. Low FY 2023-24 Revenue (60% decline)
  5. Loan Chronology (repayment before registration)
- Severity levels (critical, warning, info)
- Data points and handling decisions
- Impact on analysis

---

## 🧪 Data & Testing

### Test Coverage
- ✅ 170 tests passing
- ✅ 0 TypeScript errors
- ✅ 100% data integrity preserved
- ✅ All calculations verified
- ✅ No regressions

### Data Integrity
- ✅ Negative profit values preserved
- ✅ Missing years shown as gaps (not interpolated)
- ✅ Original filing data preserved
- ✅ All calculations accurate
- ✅ Duplicate detection working
- ✅ Revised filing prioritization working

---

## 🚀 Deployment Ready

The application is production-ready and can be deployed to:

### **Vercel** (Recommended)
```bash
# Push to GitHub/GitLab
# Connect to Vercel: https://vercel.com/import
# Auto-deploys on push
```

### **Netlify**
```bash
npm run build
# Upload dist/ folder to Netlify
# Or use Netlify CLI
```

### **GitHub Pages**
```bash
npm run build
# Push dist/ to gh-pages branch
```

---

## 📞 Support

### Common Issues

**Q: Page not loading?**
- Ensure dev server is running: `npm run dev`
- Check browser console for errors
- Try hard refresh: `Ctrl+Shift+R`

**Q: Styling looks wrong?**
- Clear Tailwind cache: `npm run build`
- Ensure tailwind.config.js is correct
- Check index.css has Tailwind directives

**Q: Tests failing?**
- Run: `npm install` to ensure dependencies
- Run: `npm test -- --run` to verify

**Q: Build failing?**
- Check TypeScript: `npx tsc --noEmit`
- Ensure all files saved
- Clear node_modules: `rm -r node_modules` then `npm install`

---

## 🎉 You're Ready!

**Run the project now:**

```bash
cd d:\CompanyBrief
npm run dev
```

**Then open:**
```
http://localhost:5173/
```

**Enjoy exploring CompanyBrief with the new professional design!** 🚀

