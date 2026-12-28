# Company Filings Story

**User:** Anonymous  
**Created:** 12/26/2026 22:59:47  
**Updated:** 12/27/2026 22:38:15  
**Exported:** 12/28/2026 17:10:08  
**Link:** [https://chatgpt.com/c/6b2ff98a-77b4-83e8-8f57-01e253533f6d](https://chatgpt.com/c/6b2ff98a-77b4-83e8-8f57-01e253533f6d)  

## Prompt:
12/26/2026, 11:00:30 PM

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)

## Response:
12/26/2026, 11:00:33 PM · gpt-6

> **Searched 1 website**
>
> 
>
> Worked for 5s

This is a **data storytelling and frontend development challenge**\. The goal isn't just to display financial figures in a dashboard; it's to transform messy company filings into a clear, trustworthy story that a business owner can understand in 60 seconds.

I'd approach it as an interactive financial report with\:

- A year-by-year company timeline.
- Revenue and profit trends with clear visualizations.
- Financial anomalies and data-quality issues, with transparent explanations of how they were handled.
- A short business narrative highlighting growth, setbacks, and the current position.
- A responsive layout that feels like a polished product on both mobile and desktop.

## What the filings reveal

The provided data belongs to Tarangini Packaging Private Limited, a fictional company. It contains filings spanning 2016 to 2025, with revenue, profit, capital, loans, directors, and shareholder information. \[[careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\]

The most important data-cleaning issues already visible are\:

| Data issue | How to handle it |
|--------|--------|
| Rupees, lakhs, and crores mixed together | Convert every financial figure to INR before calculating or charting |
| Duplicate accounts filing S1081 | Keep one copy and flag the duplicate |
| Revised 2021-22 accounts | Use the revised filing as the primary figure; retain original for comparison |
| Multiple date formats | Normalize dates before sorting |
| Loan repayment filed before loan registration | Flag the chronological inconsistency; don't silently alter records |
| Missing financial years | Display as a filing or company event, not as a missing revenue value |

Source: [careers.filesure.in](https://careers.filesure.in/public/data/filings.json?utm_source=chatgpt.com)\.

## The business story in one minute

**Tarangini Packaging: From a small startup to a ₹11.25 crore business**

- **2016-17\:** Incorporated with ₹1 lakh capital. First reported revenue of ₹18.4 lakh, but the company lost ₹3.1 lakh.
- **2017-19\:** Revenue surged from ₹96.4 lakh to ₹2.15 crore, and profits turned positive.
- **2019-20\:** Revenue dipped to ₹1.98 crore and the company slipped into a ₹22.6 lakh loss.
- **2021-23\:** The business rebounded strongly, crossing ₹6 crore in revenue and returning to profitability.
- **2023-24\:** A suspicious reporting dip showed just ₹8.91 lakh in revenue, possibly indicating an anomaly rather than a genuine collapse.
- **2024-25\:** Revenue reached ₹11.25 crore with ₹1.02 crore profit, its strongest reported year.

**Recommended page design\:** A modern editorial-style financial story with a hero summary, financial trend chart, chronological timeline, anomaly investigation panel, and data methodology footer.

I can build this as a **complete responsive React + TypeScript + Tailwind page using the supplied JSON, with interactive charts and transparent anomaly-handling logic.**

## Prompt:
12/26/2026, 11:02:14 PM

above is filing json file now give me whole devlopment plan step by step starting from simple mvp

[Attachment: filings.json]

## Response:
12/26/2026, 11:02:15 PM · gpt-6

# Company Filing Story - Complete Development Roadmap

We'll build a responsive financial storytelling website for **Tarangini Packaging Private Limited**, using the actual structure and fictional figures in your uploaded `filings.json`\.

The objective is to make a business owner understand the company's journey in one minute, while showing that the data has been cleaned carefully and financial anomalies haven't been hidden.

**My recommendation: build it in 7 phases, starting with a simple MVP and adding sophistication only after the story and calculations are correct.**

## 1\. Technology stack

[![React Logo Vector PNG | Modern JavaScript UI Library Emblem  - freepng](https://images.openai.com/static-rsc-4/VmFM3OfzM5xwTWr67GuRW8oyxJEYyNn9MFbCwbnugeHjTucYq-hOyFbdo92xuiNL7ZVkskAWLrxAiEk5EhQ2UoOSf1ou3GQzuiIrcYHyCTB4ZnzAVUbWbhEpZEhQJvQI_bOY2aSGUf8iCduKdXoQ2y3jCiRvNqZBgL_i3PQxUNs0SjgXcOYQoxQy1CvGRtEc?purpose=fullsize)](https://freepng.com/react-logo-vector-png-5430)

**React + TypeScript**

Frontend, reusable components, typed financial data

---

[![File:Vitejs-logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/CrpqN4lAxZuj6O581iBgtIO9lcNvUVagfYaPJtn05tJ2ILcSnBnScdSIWwlyYK7_oEEi033-m3kH6Qa4rLcT7KJ9vLWznXccuoXy80n2btFMAVzzg5JL5nx1c7uNsQMUXKtID1LvbAKyNpg692Aq3VdoTdG5u9Li5Ov6RlB1MO8c19Q5Br9NBht3xjQd-wA2?purpose=fullsize)](https://commons.wikimedia.org/wiki/File%3AVitejs-logo.svg)

**Vite**

Fast development server and production build

---

[![Tailwind CSS Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/-fPCD_rVpl47yOj8ZTD4n_t286xHxcdoCNObgJGC2cJf4E7StOJiCf9mv-RkFSvchbckT6Kbv0lFt2EXRWna5_gq_aFBbzLjicKxs-B90tsvusPI6yENcaRqMuWt9GAF2NTPdjCDnp9z446q5ioS2ewxV2-LqWcSb6-TSKqJLfdBIfgJFXpQA7WhiivjMB6l?purpose=fullsize)](https://seeklogo.com/vector-logo/434090/tailwind-css)

**Tailwind CSS**

Responsive layout and consistent styling

---

[![前端开发者常用的9个JavaScript图表库_npm 图表库-CSDN博客](https://images.openai.com/static-rsc-4/6ECFNsl9ALQLAM5wf5JuzNoxBRc-Azefd1lk0HipDZv6HFTwN03AmXcil1gegIFH5GyVECM6_ZFQLaai3i-9IAc7ZzZkISqwq4454KlQzGLLelvXtpDtAOdz5jKrdu7YnuHJk8p_yvAwsdTry-2hNq5ZACIgXTFOsAL3dWceOOIO84XxenCDiEmkhMFwfiUe?purpose=fullsize)](https://blog.csdn.net/powertoolsteam/article/details/78841205)

**Recharts**

Revenue, profit and margin charts

---

[![lucide CDN by jsDelivr - A CDN for npm and GitHub](https://images.openai.com/static-rsc-4/XWeSODCXCXqqS61h9cXHeBs0F29eB5jBbs31_x4sen1801LCJZ7J9PCvYsdc30nIMj5CyC3TkLV3GTTnPP0bbi96qk0rSDoM0EpdQwr2dIUZVUw5-l5i1A6LnUm4xjFVS9Q9_dSo4kUTbqxJ4scKJNcKyhfdIsrGLMtgjIF8F2xaA9zv-m48tv-8y3c-e_pC?purpose=fullsize)](https://www.jsdelivr.com/package/npm/lucide)

**Lucide React**

Clean icons for financial insights and timeline events

No backend, database, login, or paid AI API is necessary for the first version. The application can read and process the provided JSON locally.

## 2\. Phase 1 - Simple MVP

(First working version)

The first version should only tell the story using the available data. No advanced filtering, AI, or complex dashboard.

### Features

- Company name and incorporation date
- Revenue and profit summary
- Revenue and profit chart
- Financial year-by-year timeline
- Basic company events
- Simple responsive layout

### Suggested page layout
[![The impact of open-book management in small business - Teamshares](https://images.openai.com/static-rsc-4/KNbaPoYe-tisnGrynyLhN_XpHiczGfi9kbRunD-4wCEBeMs_DjoopFccnvHcnk6zbe05BXS149jBE8xBhBaddmaCtoCx-EW1IuMg65pGDmT68oAMhwYs67ESs29ge1iX4uPeBZ91eD7FPcgxcfYGu-h_63Vu4NwwG7E1L3Xstad6SBGAKPDhN1Sr19711Thb?purpose=fullsize)](https://www.teamshares.com/resources/open-book-management/)

Visual direction: editorial financial report, large numbers, clean charts and concise explanations.

```text
┌──────────────────────────────────────────┐
│ Tarangini Packaging Pvt. Ltd.           │
│ Company story | 2016 - 2025             │
│                                          │
│ Revenue: ₹11.25 Cr    Profit: ₹1.02 Cr    │
│                                          │
│ Revenue & Profit Growth                 │
│ ┌──────────────────────────────────────┐ │
│ │         Interactive Line Chart      │ │
│ └──────────────────────────────────────┘ │
│                                          │
│ Company Journey                          │
│                                          │
│ 2016  Incorporated                       │
│ 2017  First reported loss                │
│ 2018  Profitability begins               │
│ 2020  Loss reported                      │
│ 2022  Recovery                            │
│ 2023  Crosses ₹6 crore revenue            │
│ 2024  Unusual revenue dip                 │
│ 2025  Strongest reported year             │
└──────────────────────────────────────────┘
```

### MVP acceptance criteria

- JSON loads correctly.
- Figures display in the correct units.
- Revenue and profit charts are visible.
- Timeline is sorted chronologically.
- Layout works at 375px mobile width and desktop.
- No console errors.

**Deliverable\:** A deployed or locally running website that communicates the company's financial journey without needing to explain the raw JSON.

## 3\. Phase 2 - Data ingestion and normalization

This is the most important technical phase. Before creating charts, build a small data-processing layer that transforms the raw filings into consistent data.

### Step 1: Define TypeScript types

`src/types/filing.ts`

```ts
export interface Filing {
  id: string;
  form: string;
  filed: string;
  financial_year: string | null;

  unit?: "rupees" | "lakhs" | "crores";

  revenue?: number;
  profit?: number;

  capital_inr?: number;
  amount_inr?: number;
  raised_inr?: number;
  shares?: number;
  shareholders?: number;

  directors?: string[];
  name?: string;
  lender?: string;
  note?: string;
}

export interface FinancialYear {
  year: string;
  revenue: number;
  profit: number;
  filingId: string;
  revised: boolean;
}

export interface CompanyEvent {
  id: string;
  date: string;
  type: string;
  title: string;
  description: string;
}
```

### Step 2: Normalize financial units

All values should be converted into INR before calculating totals or trends.

| Unit in JSON | Conversion to INR |
|--------|--------|
| Rupees | × 1 |
| Lakhs | × 100,000 |
| Crores | × 10,000,000 |

```ts
export function toINR(
  value: number,
  unit: string
): number {
  switch (unit) {
    case "rupees":
      return value;

    case "lakhs":
      return value * 100000;

    case "crores":
      return value * 10000000;

    default:
      throw new Error(`Unknown unit: ${unit}`);
  }
}
```

### Step 3: Parse filing dates

The JSON has both ISO dates and DD/MM/YYYY dates.

```ts
export function normalizeDate(date: string): string {
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) {
    const [day, month, year] = date.split("/");
    return `${year}-${month}-${day}`;
  }

  return date;
}
```

Validate that the resulting date is real before using it.

### Step 4: Resolve duplicate filings

The dataset contains two identical accounts filings with ID `S1081` for 2018-19.

Rules\:

- Compare filing ID and normalized contents.
- If both are identical, retain one financial record.
- Record the duplicate in a data-quality report.
- If records with the same ID differ, do not silently discard either one.

### Step 5: Resolve revised accounts

The 2021-22 financial year has\:

| Filing | Revenue | Profit |
|--------|--------|--------|
| S1166 Original | ₹4.029 Cr | ₹31.5 lakh |
| S1171 Revised | ₹4.129 Cr | ₹29.8 lakh |

Use S1171 as the primary financial record.

Preserve S1166 so the user can inspect the revision.

### Step 6: Generate normalized financial records

Create\:

`src/lib/normalizeFilings.ts`

```ts
import type {
  Filing,
  FinancialYear
} from "../types/filing";

import { toINR } from "./currency";

export function normalizeFilings(
  filings: Filing[]
): FinancialYear[] {

  const accounts = filings.filter(
    f => f.form === "Accounts"
  );

  const result = new Map<string, FinancialYear>();

  for (const filing of accounts) {
    if (!filing.financial_year) continue;

    if (
      filing.revenue === undefined ||
      filing.profit === undefined ||
      !filing.unit
    ) {
      continue;
    }

    const normalized = {
      year: filing.financial_year,
      revenue: toINR(filing.revenue, filing.unit),
      profit: toINR(filing.profit, filing.unit),
      filingId: filing.id,
      revised: filing.note === "Revised"
    };

    const existing = result.get(normalized.year);

    if (!existing || normalized.revised) {
      result.set(normalized.year, normalized);
    }
  }

  return Array.from(result.values())
    .sort((a, b) => a.year.localeCompare(b.year));
}
```

This is a starting implementation. Before using it in production, add explicit duplicate detection and revision validation rather than relying only on the `Map`\.

**Deliverable\:** Clean financial records that can be used consistently by charts, summaries, and the timeline.

## 4\. Phase 3 - Financial storytelling

Now move from simply displaying numbers to explaining the business journey.

### Revenue and profit chart

Use a combined line chart.

- Revenue: blue line
- Profit: green line
- Loss: red values or a separate visual treatment
- X-axis: financial year
- Y-axis: INR in crores

Use a tooltip that shows the original financial year, revenue, profit or loss, and profit margin.

### Financial summary cards

Create four cards\:

| Card | Meaning |
|--------|--------|
| Latest Revenue | Revenue for 2024-25 |
| Latest Profit | Profit for 2024-25 |
| Profit Margin | Profit divided by revenue |
| Revenue Growth | Latest revenue versus previous year |

For the dataset\:

- Latest revenue: ₹11.246 crore
- Latest profit: ₹1.023 crore
- Latest profit margin: approximately 9.1%
- Revenue growth from 2023-24 to 2024-25: approximately 12,524%

That last number is mathematically correct but extremely unusual because the prior year reports only ₹8.91 lakh. It should be accompanied by a warning rather than presented as an ordinary growth story.

### Generate business insights

Create a separate function\:

`src/lib/generateInsights.ts`

```ts
export function generateInsights(
  records: FinancialYear[]
) {
  const insights = [];

  const losses = records.filter(
    record => record.profit < 0
  );

  if (losses.length > 0) {
    insights.push({
      type: "warning",
      title: "Loss-making years",
      description:
        `The company reported losses in ${
          losses.map(r => r.year).join(", ")
        }.`
    });
  }

  const latest = records[records.length - 1];

  if (latest) {
    insights.push({
      type: "positive",
      title: "Latest reported performance",
      description:
        `Revenue reached ₹${(
          latest.revenue / 10000000
        ).toFixed(2)} crore in ${latest.year}.`
    });
  }

  return insights;
}
```

Expand this later with recovery, margin decline, growth and unusual fluctuations.

**Deliverable\:** A page that tells a financial story instead of just presenting a chart.

## 5\. Phase 4 - Anomaly detection and transparency

(Important differentiator)

This phase makes the project more impressive because it shows that the application doesn't blindly trust every filing.

### Anomalies to detect in the uploaded data

| Issue | Detection | Treatment |
|--------|--------|--------|
| Duplicate S1081 | Same ID, date and financial figures | Retain one; flag duplicate |
| Revised accounts S1171 | Same year, marked Revised | Use revised record; preserve original |
| Mixed financial units | Different unit fields | Normalize to INR |
| Revenue dip in 2023-24 | ₹4.129 Cr to ₹8.91 lakh | Flag as unusual; retain reported figure |
| Loan chronology | Repayment dated 2019 before registration dated 2020 | Flag inconsistency; do not rewrite dates |
| Missing financial years | No accounts filing for some years | Show gap; do not interpolate financial figures |

### Implement anomaly detection

`src/lib/detectAnomalies.ts`

```ts
export interface Anomaly {
  id: string;
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  affectedFilings: string[];
  resolution: string;
}

export function detectAnomalies(
  filings: Filing[],
  financials: FinancialYear[]
): Anomaly[] {

  const anomalies: Anomaly[] = [];

  // Duplicate filing IDs
  const ids = new Map<string, Filing[]>();

  for (const filing of filings) {
    const group = ids.get(filing.id) ?? [];
    group.push(filing);
    ids.set(filing.id, group);
  }

  for (const [id, group] of ids) {
    if (group.length > 1) {
      anomalies.push({
        id: `duplicate-${id}`,
        severity: "medium",
        title: "Duplicate filing",
        description: `${id} appears multiple times.`,
        affectedFilings: [id],
        resolution: "Check for identical contents and retain one copy."
      });
    }
  }

  // Unusual revenue change
  for (let i = 1; i < financials.length; i++) {
    const current = financials[i];
    const previous = financials[i - 1];

    if (
      previous.revenue > 0 &&
      current.revenue / previous.revenue > 5
    ) {
      anomalies.push({
        id: `revenue-spike-${current.year}`,
        severity: "high",
        title: "Unusual revenue change",
        description:
          `Revenue increased by more than 5x from ${previous.year} to ${current.year}.`,
        affectedFilings: [current.filingId],
        resolution:
          "Keep reported values and flag the change for human review."
      });
    }
  }

  return anomalies;
}
```

This is illustrative starter logic. You'll need to add\:

- Revised filing recognition
- Date inconsistency checks
- Missing financial-year detection
- Negative revenue and invalid-value checks
- Duplicate content verification

### Anomaly UI
[![Accounting Software Philippines | AI-Native ERP | HashMicro](https://images.openai.com/static-rsc-4/-f9xyGvKLRS6zdqlk-iKQCR_GcmJiTL-SQS7AQhvMUg20JCWOXCdVhOFpLfJfpDkHTLAfOZlufTxXq6PTMKwayMySkwUvhnRX5ebq8x-dF4MlMiYko9utad5MCKQGp_KRKFSRJBz8KGbmAETaeLS3k1KeL248bZ4-9dlpA9roPShcRyWOdPWnyNSVayB6gYR?purpose=fullsize)](https://www.hashmicro.com/ph/accounting-software)

Each anomaly should contain\:

- What was detected?
- Which filing caused it?
- Why is it suspicious?
- Was it automatically corrected or just flagged?
- What was retained in the final chart?

**Deliverable\:** A trustworthy financial report with a clear audit trail.

## 6\. Phase 5 - Company timeline and filing explorer

The timeline should tell the company story chronologically.

Build a reusable event card.

```tsx
interface TimelineEventProps {
  date: string;
  title: string;
  description: string;
  type: string;
}

export function TimelineEvent({
  date,
  title,
  description,
  type
}: TimelineEventProps) {
  return (
    <article className="timeline-card">
      <span>{date}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="event-type">
        {type}
      </span>
    </article>
  );
}
```

### Timeline events to include

- Company incorporation
- First accounts filing
- Share allotment
- Loan registration
- Director departure and appointment
- Accounts filings
- Annual returns
- Loan repayment
- Revised accounts
- Latest financial performance

Add a filing explorer where the user can click an event and see its original JSON details.

This is useful because it links the narrative back to its evidence.

**Deliverable\:** A company history that can be explored year by year.

## 7\. Phase 6 - Responsive design and polish
[![Viewport UI - UI curated experiences for you inspiration.](https://images.openai.com/static-rsc-4/0zvtRqLtPVGu6C4Olf5bWLQO8wP1OJicVEgZqZon_a7QGisiCI8T9hs9p_n5Bfyp96_RiEqufVQUsO8JnY7rabN5-zTM3IsNcS-22_Dldblufd0P9lznnlowJpfBkKVFtQJiBhTpWB0iu_XtDAI3jhdGtDiiYGLh4rq5qWNUealDCMWj7BVx4Wfc9_y9QyQ7?purpose=fullsize)](https://viewport-ui.design/page/5/)

[![Sellin responsive by Taras Migulko on Dribbble](https://images.openai.com/static-rsc-4/Ohphh-2dT7ptXJANF9mf9uO3A6xjS7KhjuWo7V3OBmMFT-0gVXwjJDsWokSvXMXN_QuociF_yubGesu-mJdlGbzNRdoDlW_r7H9kr8hcUCsBh2_syAuLz3nyHMU26y4A-sntGxDjI80AWQN2aQhLcJxXbq1y1WxtGOaKBofo2RZFvJ3JsAPAOSS98sbgsiZF?purpose=fullsize)](https://dribbble.com/shots/26478473-Sellin-responsive)

[![25 Software HR Terbaik Dan Populer Di Indonesia Tahun 2025](https://images.openai.com/static-rsc-4/wCcv3QAkBW7Z2FxWfthUDttEiF_pkTeXslkMkDM7AAmKaAAv3MprNwo7JT08IPVMIb1qtc7-03evSOpG6_wCr5TQN5t7oQxO8-hMMAhV1HCT7oqWY7juwgBMSS60l98yLMCo4R4JwwlYYeZoaOL-OYxVokv774rGFiVDTa79-NbdcCxeUvTtkKJFtXZreLiN?purpose=fullsize)](https://www.corpnet.net.id/blog/informasi/software-hr-terbaik)

[![About | Ceres Capital Group](https://images.openai.com/static-rsc-4/JhweLccSzmpH9tNTHT4TLfBuIbSMa33ZzKecltU2NftrZBuvfZ-Tb2xJGPOzOGIMdF39_Fbyz2PqiBjqR4uGTf668gS3NT6Q4nHGg_yWIlo0Vy3mqI1LdGTKT9DB2RUrW1WoUGfhUh3ZYyC6tVp6F726j4CsxptOOoL6hEMP2xLXEtDWHP8f8dDqAuaCNEst?purpose=fullsize)](https://www.cerescapital.co.uk/about)

[![Crux of Capitalism Initiative examines the economic health of publicly listed firms](https://images.openai.com/static-rsc-4/r-S_5LzUJciuikDNLZvjFF1LOct1PZ7_GftrbWS3sfswegAvYjNjbx_h05Z3pWDJI2-LpMNh_giP6r88K-ilRLtqDst74Jhl6HY8G6YgY47yD-gmw6ImPwCckIxXRwD4rSetyp5czSNs-sCsavEpT8IGmBbtxyU2IYp-eJHUW_DJ-ociVWay3dpHb53ruxWo?purpose=fullsize)](https://www.unisg.ch/en/newsroom/crux-of-capitalism-initiative/)

[![Israel Silva - Product Designer - Smart Financeiro](https://images.openai.com/static-rsc-4/c26XWNI5p0EBDACWuvm4Z10Dp-jUq8DMmZXEL6hyCG6Qpd-Vn5Wzo5F6VWWRztoemSYkxKuy1vSBvSip2n697kIS2jHK66q7Ftd8fv_GO89PmdKsdeA1m63DvZ5-X3sCnMN0Tc7axxint3fKNKWph5nOyUDSEDQo2RrBkZ9efrUgC0Jw9fGOanyNIcoiyixC?purpose=fullsize)](https://isrrr.com/smart-financeiro)

[![More to Money | Personal Finance Insights, Smart Budgeting, & Investment Growth](https://images.openai.com/static-rsc-4/9f74Um_eWeTBTAJzcVZz9jWCMIvPsUA5NVSPTQRU6MRIwmSSLuSRQ5PeUvxkkNaYvG5qisKwsTyD2PJ6A2KaCvxr3c1_tomcaBlj3vN2z1WD0I0zBG2I4UPdXQqHpkL2UkAPJYCHMB4qQB_eIOcTIlFx8Aa_vODF0rOZ40raFXpi5O29-bLscz3D567ohlJc?purpose=fullsize)](https://app.moretomoney.com/)

[![Investing for Beginners | How to Start Investing in Stocks | Revolut Iceland](https://images.openai.com/static-rsc-4/FjDf5gV1bYk_hrR_c7edIqXHgW5cc9eZiX6YaCRj-_9jJiXVM1uFgJFN-28c9xkLzRiMawIY-83z1EOlGf7H9aHGnFrGlhZmrKUq47kAiIRE6K0Icbhb51LoJfrHiCHw7Pw5p2rpysi_KHYPS-d8lELm6dWunl9qSKqWYj06JKPTMTpo6gHzcF2kB-CTGVO5?purpose=fullsize)](https://www.revolut.com/en-IS/stock-trading/)

[![Aura Intelligence | Fintech SaaS Platform :: Behance](https://images.openai.com/static-rsc-4/uygrP8DwB-srBFL7aBsl1l8ajCTiBoAwIxdXZI7OPBSBbCR3wknQcePvw1jwyyiVHmJjQRF4bdQ018CuE2thu-y8vf-X7aG5kxEbSrJVj2iPdhzQwwaJUptjOuqTxU17kMSxRpMEOWX3EdniWJSNuKbV02ZyF4y1Avpi9Gk1t6s9sjZf8zuv_xW96ts3qKbz?purpose=fullsize)](https://www.behance.net/gallery/250374175/Aura-Intelligence-Fintech-SaaS-Platform)

[![Field Service Dispatch Mobile App by Isaac Sanchez on Dribbble](https://images.openai.com/static-rsc-4/wCVCA5aWSZm2X9531uSgWE0fOQv8APrhA5NNukWTR7a49RuTnO_MEleqs9oPrBzETdwqoSVErhltDCPhvkem678BHUBBPJVa9H7qVseYybX_UJSas8FhtO3wb21vdthiI-W1xXM3riHuS4gtlnQmcvfAAtE-yBGoGpsPlPG8RY1bhCUNLCFEve-5rZqGF4rZ?purpose=fullsize)](https://dribbble.com/shots/26302643-Field-Service-Dispatch-Mobile-App)

[![UX Case Study: Fitur Cash Flow dan Live Tracking Aplikasi Krealogi | by Yudhafrnando | Medium](https://images.openai.com/static-rsc-4/b8Sfte9SQQns4wTYmnxJXDYRa0QTcM4C2k1ljyFMfX7Pf3S8uFN371mNZ_i3vH5Jq5evtqKFU-Qiog5JgsFOu9vMNueti6LRCu9y4rlAzDPsiEtRSAQ6lFdi9c-EUyAb8nzNaDub3uYVODDEkVee6CWig8_yOBJbNyQ9T3u9-fJvekq2M9iSk4JhSEf_08nN?purpose=fullsize)](https://medium.com/%40yudyudfernando46/ux-case-study-fitur-cash-flow-dan-live-tracking-aplikasi-krealogi-6ae970dece9a)

[![Free Hotel Bill Generator - GST-Compliant Bills Online](https://images.openai.com/static-rsc-4/cgdyb6bbs4fsqzpjv1O-a4j9EksUBt1DX-wZp_C3KabD0MT9YYr2v7Ms8W6pbPXBiC_sb8doHTSxfDWT_EXgLQtgfhcGOl-I2f2Yg2FnN4EDo4Au342Qsh6gjasQh3yMLkpm-fEP5bLZKcKzmHZ3lRrs9D_fztI0jsZj7hcHZIzzB5XNHw1oGbfjda2imlmh?purpose=fullsize)](https://easykhata.app/hotel-bill-format)

[![2012 Thomson Reuters Annual Report |      Fathom Information Design](https://images.openai.com/static-rsc-4/ZoAeCaQAdIb7IQ7IRLjPG_dhHngmINr62t8WwcBbUVbJv5m2U4JhkBOUWBz3yCdGjzlZej1WETqrZKbGWAK5_bTwmZSTWnZGnHaGLGOBEzrWlZwe-n9tzQiHkUm9Zzh9VAMtLaupsZKX2zrfrhPFCTTYQVe2mbqrgs4aKdPp13e3tVSwgiVb2nIvK8k5tm_h?purpose=fullsize)](https://www.fathom.info/notebook/4126/)

[![Lunafi | Accounting](https://images.openai.com/static-rsc-4/-QpKfHQhSEBY03hbsN96qFimBTvF5FqNaN3evlq1HW2PM9YlbhYrdtFiN_yssWpbh6wbN8BtEVX3Zf_zDNorlqIZBObuRpTJeMEB9Leuu4DUQw8ePXR7xL9_ZWb8ohMv4ZdXMWo-yNivcvsjbO6O68NZ3UDGSlSZXwwsbburNMmozDaGNtLB3NqF0AJQy3yh?purpose=fullsize)](https://www.lunafi.co/accounting)

[![Driver-Based Performance Analysis — From Financial Outputs to Operational Inputs | Onetribe Advisory - Modern Data Infrastructure](https://images.openai.com/static-rsc-4/ZLWJ81VzFgx12fpvfvwejUBzjsFUHnSSDxlDpmjHCrJ-CaO1umzNYbnt5wXlKLFB_cPPVjeinDg7ydTs_Q57XRKByo-fd1n1g3095pnHTTODc-6Ly9zT9DriakYW34DWqX3zyVW9DK207ySQ3-L0grLUdcjJUMeHTjF22_1JEXhijaAOSrS-229jQT5oiPQf?purpose=fullsize)](https://www.onetribeadvisory.com/knowledge-hub/driver-based-performance-analysis/)

### Desktop layout

- Centered content, maximum width around 1200px
- Summary cards in a four-column grid
- Large financial chart
- Timeline in a vertical or alternating layout
- Anomaly panel beside or below the chart

### Mobile layout

- Single-column layout
- Summary cards in two columns or a compact stack
- Chart with horizontal scrolling only if necessary
- Timeline in one vertical column
- Anomaly cards stacked vertically
- Tap-friendly filing details and tooltips

### Responsive breakpoints

| Screen | Layout |
|--------|--------|
| Under 640px | Single column |
| 640-1024px | Two-column cards |
| Over 1024px | Full dashboard layout |

### Visual polish

- Consistent spacing
- Clear typography
- Currency formatting
- Loading and error states
- Accessible color contrast
- Keyboard navigation
- Subtle transitions
- Avoid excessive gradients and decorative animations

**Deliverable\:** A polished page usable on phones, tablets and laptops.

## 8\. Phase 7 - Testing, deployment and final delivery

### Testing checklist

**Data correctness**

- [ ] Every revenue and profit value is normalized correctly.
- [ ] Original and revised filings are distinguishable.
- [ ] Duplicate records are identified.
- [ ] Missing values aren't treated as zero.
- [ ] Financial years are sorted correctly.
- [ ] Filing dates are normalized correctly.
- [ ] Revenue growth and profit margin formulas are correct.

**UI**

- [ ] Chart shows losses below zero.
- [ ] Tooltips show correct values.
- [ ] Timeline entries are sorted by filing date.
- [ ] Anomaly explanations are understandable.
- [ ] Mobile layout doesn't overflow.
- [ ] All filing detail panels work.

**Deployment**

- [ ] Production build succeeds.
- [ ] No console errors.
- [ ] JSON loads in production.
- [ ] Website is accessible on mobile.
- [ ] GitHub repository includes README and setup instructions.

Deploy using Vercel or Netlify.

---

## 9\. Recommended project structure

```text
company-story/
│
├── public/
│   └── data/
│       └── filings.json
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── CompanySummary.tsx
│   │   ├── FinancialCards.tsx
│   │   ├── RevenueProfitChart.tsx
│   │   ├── CompanyTimeline.tsx
│   │   ├── TimelineEvent.tsx
│   │   ├── AnomalyPanel.tsx
│   │   ├── AnomalyCard.tsx
│   │   └── FilingExplorer.tsx
│   │
│   ├── lib/
│   │   ├── currency.ts
│   │   ├── normalizeDates.ts
│   │   ├── normalizeFilings.ts
│   │   ├── detectAnomalies.ts
│   │   ├── generateInsights.ts
│   │   └── calculations.ts
│   │
│   ├── types/
│   │   └── filing.ts
│   │
│   ├── hooks/
│   │   └── useCompanyData.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── tests/
│   ├── currency.test.ts
│   ├── normalizeFilings.test.ts
│   ├── detectAnomalies.test.ts
│   └── calculations.test.ts
│
├── package.json
└── README.md
```

## 10\. Development order and milestones

(M1)

**Basic MVP**

Load JSON, company overview, financial cards, basic chart, timeline.

Goal: Working end-to-end page.

---

(M2)

**Data normalization**

Unit conversion, date parsing, duplicate detection, revised filings.

Goal: Accurate financial records.

---

(M3)

**Financial insights**

Growth, losses, margins, recovery, unusual changes.

Goal: One-minute business story.

---

(M4)

**Data quality and anomalies**

Flags, evidence, explanations, resolution history.

Goal: Trustworthy storytelling.

---

(M5)

**Filing explorer**

Interactive timeline and original filing details.

Goal: Trace every insight back to source.

---

(M6)

**Responsive polish**

Mobile layout, accessibility, tooltips, styling.

Goal: Professional presentation.

---

(M7)

**Testing and deployment**

Unit tests, build validation, README, Vercel/Netlify.

Goal: Submission-ready project.

## 11\. What I would avoid

Don't overengineer this challenge.

- No authentication.
- No database.
- No backend API.
- No LLM-based analysis initially.
- No complicated financial prediction model.
- No artificial revenue interpolation.
- No automatic correction of suspicious figures without explanation.

The challenge is to demonstrate **frontend development, data processing, financial reasoning, anomaly detection, and storytelling**\.

## 12\. Final target

(Submission-ready)

Your final page should allow a business owner to answer these five questions within one minute\:

1. How did the company start?
2. Did revenue grow?
3. Did the company make profits or losses?
4. What unusual things happened in the filings?
5. How trustworthy are the displayed numbers?

**My recommendation\:** Complete M1 and M2 before investing heavily in UI polish. A beautiful dashboard with incorrect financial calculations is worse than a simple but trustworthy financial story.

Next, I can turn this roadmap into a **complete implementation guide with exact terminal commands, package installation, and step-by-step coding prompts for each phase**, so you can build it in VS Code using an AI coding assistant without losing control of the architecture.

## Prompt:
12/26/2026, 11:08:39 PM

yes and also tell me each design decision impact and importance with constraint.

## Response:
12/26/2026, 11:09:33 PM · gpt-6

# Company Filing Story - Implementation Guide + Design Decision Analysis

We'll build **Tarangini Packaging Private Limited: The Business Story Behind the Filings** as a production-quality, responsive financial storytelling website.

I'll structure this as an implementation guide you can follow in VS Code, including\:

- Exact terminal commands
- Project setup and file structure
- Development order from MVP to final version
- AI coding assistant prompts for each phase
- Design decisions, their importance, and their impact
- Constraints and trade-offs behind every major choice
- Testing and deployment strategy

The key principle is\:

**Build the simplest version that tells the correct story, then progressively improve its reliability, clarity, and visual quality.**

## 1\. Project definition and constraints

(Goal)

**One-minute financial storytelling**

A business owner should understand company growth, profitability, setbacks and unusual filings within 60 seconds.

---

(Data)

**Single provided JSON file**

No external company API or additional financial data needed.

---

(Frontend)

**React + TypeScript + Vite**

Component-based, typed, and fast to develop.

---

(Charts)

**Recharts**

Interactive financial visualizations without building a chart engine from scratch.

---

(Deployment)

**Static website hosting**

Vercel or Netlify. No backend or database needed for this dataset.

### Project constraints

| Constraint | Why it matters |
|--------|--------|
| One-minute readability | Avoid overwhelming the reader with raw filings |
| Financial accuracy | Incorrect unit conversion can completely distort the story |
| Traceability | Insights must be linked to the source filings |
| Responsive | Must work on phone and laptop |
| No invented financial data | Missing years cannot be filled with fabricated values |
| Transparent anomaly handling | Suspicious values must be flagged, not silently corrected |
| Simple deployment | No backend infrastructure or paid API dependency |

---

# 2\. Phase 0 - Development environment

## Step 1: Create the project

Open PowerShell in VS Code.

```powershell
npm create vite@latest company-story -- --template react-ts
cd company-story
npm install
npm run dev
```

Open the URL shown in your terminal, normally\:

`http://localhost:5173`

## Step 2: Install dependencies

```powershell
npm install recharts lucide-react
npm install -D tailwindcss @tailwindcss/vite vitest
```

For this implementation, use the current Tailwind CSS Vite integration rather than an older Tailwind v3 configuration tutorial.

## Step 3: Add the JSON file

Create\:

```text
public/data/filings.json
```

Copy your uploaded JSON into this file.

The application will load it using\:

```ts
fetch("/data/filings.json")
```

## Step 4: Configure Tailwind

Configure the Vite plugin following the installed Tailwind version's setup instructions, then import Tailwind in your CSS.

## Design decisions - Phase 0

| Decision | Importance | Impact | Constraint |
|--------|--------|--------|--------|
| Vite instead of Next.js | Medium | Faster setup and simpler static app | No server-side features needed |
| TypeScript instead of JS | High | Prevents many data structure errors | Requires type definitions |
| Local JSON instead of API | High | Free, simple, deterministic | Only provided data available |
| Recharts instead of D3 | Medium | Faster chart development | Less custom chart control |
| Tailwind instead of CSS framework | Medium | Consistent responsive styling | Requires utility-class discipline |

**Why not Next.js?** This challenge is a single-page data storytelling application. Server-side rendering, routing infrastructure, and API routes add complexity without providing a meaningful MVP benefit.

---

# 3\. Phase 1 - Build the simple MVP

(M1 · Functional website)

**Goal\:** Load the JSON and display a readable company story with financial cards, a chart, and timeline.

Do not implement anomaly detection yet. First make the basic page work correctly.

## Step 1: Create the initial structure

```powershell
New-Item -ItemType Directory -Force src\components
New-Item -ItemType Directory -Force src\lib
New-Item -ItemType Directory -Force src\types
New-Item -ItemType Directory -Force src\data
New-Item -ItemType Directory -Force src\hooks
New-Item -ItemType Directory -Force tests
```

Use this initial structure\:

```text
src/
├── components/
│   ├── Header.tsx
│   ├── CompanyOverview.tsx
│   ├── FinancialCards.tsx
│   ├── RevenueProfitChart.tsx
│   └── CompanyTimeline.tsx
│
├── types/
│   └── filing.ts
│
├── lib/
│   └── currency.ts
│
├── hooks/
│   └── useCompanyData.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

## Step 2: Define the data types

Create `src/types/filing.ts`\.

```ts
export interface Filing {
  id: string;
  form: string;
  filed: string;
  financial_year: string | null;
  unit?: string;

  revenue?: number;
  profit?: number;

  capital_inr?: number;
  amount_inr?: number;
  raised_inr?: number;

  shares?: number;
  shareholders?: number;

  directors?: string[];
  name?: string;
  lender?: string;
  note?: string;
}

export interface FinancialYear {
  year: string;
  revenue: number;
  profit: number;
  filingId: string;
  filed: string;
  revised: boolean;
}

export interface CompanyData {
  company: string;
  filings: Filing[];
}
```

### Design decision

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Every component uses a consistent financial data structure |
| Constraint | Raw JSON has optional fields and multiple filing types |
| Trade-off | More initial setup, fewer errors later |

Avoid defining `any` for the entire JSON. It makes it easy for an AI coding assistant to accidentally mix revenue, loan amounts, and capital.

## Step 3: Create the currency formatter

`src/lib/currency.ts`

```ts
export function toINR(
  value: number,
  unit: string
): number {
  switch (unit.toLowerCase()) {
    case "rupees":
      return value;

    case "lakhs":
      return value * 100000;

    case "crores":
      return value * 10000000;

    default:
      throw new Error(`Unsupported unit: ${unit}`);
  }
}

export function formatCrores(value: number): string {
  return `₹${(value / 10000000).toFixed(2)} Cr`;
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
```

## Step 4: Load the data

Create `src/hooks/useCompanyData.ts`\.

```tsx
import { useEffect, useState } from "react";
import type { CompanyData } from "../types/filing";

export function useCompanyData() {
  const [data, setData] = useState<CompanyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data/filings.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to load company filings");
        }

        return response.json();
      })
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
```

## Step 5: Build the page

Your first page should contain\:

1. Company name and incorporation date
2. Latest revenue
3. Latest profit
4. Revenue and profit chart
5. Company timeline

Start with a simple layout.

```tsx
export default function App() {
  return (
    <main className="container">
      <header>
        <h1>Tarangini Packaging</h1>
        <p>Company story · 2016-2025</p>
      </header>

      <section className="financial-cards">
        {/* Revenue, profit, margin */}
      </section>

      <section>
        {/* Revenue and profit chart */}
      </section>

      <section>
        {/* Company timeline */}
      </section>
    </main>
  );
}
```

## AI coding prompt for Phase 1

Use this prompt in your coding assistant\:

**document: **

Build Phase 1 of a responsive financial storytelling website using React, TypeScript, Vite, Tailwind CSS, Recharts, and Lucide React.

Project name: Company Story.

Company: Tarangini Packaging Private Limited.

Data source: public/data/filings.json.

Requirements:
1. Create a company overview header.
2. Create financial summary cards for revenue, profit, and profit margin.
3. Create a revenue and profit chart using Recharts.
4. Create a chronological company timeline.
5. Load data from the local JSON file.
6. Use TypeScript interfaces, not any.
7. Use reusable components.
8. Implement loading and error states.
9. Create a responsive mobile-first layout.
10. Use a clean editorial financial-report design, not a generic admin dashboard.

Do not create a backend, database, authentication, AI integration, or financial predictions.

Before coding, inspect the JSON structure and explain the component and data flow. Implement the minimum working version first.

Acceptance criteria:
- npm run dev works.
- JSON loads correctly.
- Revenue and profit are displayed in INR.
- Chart and timeline render.
- No horizontal overflow at 375px width.
- No console errors.

**Checkpoint\:** Your page should work from the raw JSON, but you may still have duplicate and revised records. That is expected until Phase 2.

---

# 4\. Phase 2 - Data normalization and reliability

(M2 · Financial correctness)

This phase is where you prevent the UI from telling the wrong story.

## Step 1: Create a normalized dataset

Create `src/lib/normalizeFilings.ts`\.

The pipeline should be\:

```text
Raw JSON
   ↓
Validate records
   ↓
Normalize dates
   ↓
Normalize financial units
   ↓
Identify duplicates
   ↓
Resolve revised filings
   ↓
Sort by financial year
   ↓
Normalized dataset
```

Do not let components directly process raw financial figures.

### Design decision: Separate raw and normalized data

| Aspect | Decision |
|--------|--------|
| Importance | Very high |
| Impact | All calculations and charts use consistent records |
| Constraint | Original filings must remain available for evidence |
| Trade-off | Additional transformation layer |

Keep the raw JSON unchanged. Never overwrite the original filing while cleaning it.

## Step 2: Duplicate detection

The JSON contains two S1081 records.

One uses\:

`29/10/2019`

The other uses\:

`2019-10-29`

They contain the same financial figures.

The logic should compare\:

- Filing ID
- Form
- Normalized date
- Financial year
- Financial values
- Other relevant fields

If the records match, treat one as a duplicate for financial calculations.

If the records differ, flag them for review instead of automatically deleting one.

### Design decision: Duplicate handling

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Avoids double-counting filings |
| Constraint | Duplicate IDs don't always mean duplicate content |
| Trade-off | Need content comparison and review rules |

## Step 3: Revised filings

The JSON has two records for 2021-22.

- S1166: Revenue ₹402.9 lakh, profit ₹31.5 lakh
- S1171: Revenue ₹412.9 lakh, profit ₹29.8 lakh, marked Revised

Use S1171 for the primary financial chart.

Retain S1166 for the filing explorer and revision explanation.

### Design decision: Revised record priority

| Aspect | Decision |
|--------|--------|
| Importance | Very high |
| Impact | Prevents reporting outdated financial values |
| Constraint | Must preserve original records and explain revisions |
| Trade-off | More complex financial-year selection |

Do not simply select the latest filing date for every year. Prefer a filing explicitly marked revised, and flag conflicting or multiple revisions for manual review.

## Step 4: Add validation

Create `src/lib/validateFilings.ts`\.

Check for\:

- Missing financial year
- Missing revenue or profit
- Unknown units
- Invalid date
- Duplicate filing
- Revised accounts
- Negative revenue
- Conflicting records

**Important\:** Missing revenue is not zero revenue. A missing financial year is not proof that the company had no business activity.

## AI coding prompt for Phase 2

**document: **

Implement Phase 2: Financial data normalization and validation.

Inspect the provided filings.json before writing code.

Create:
- src/lib/normalizeDates.ts
- src/lib/currency.ts
- src/lib/normalizeFilings.ts
- src/lib/validateFilings.ts
- src/types/filing.ts

Requirements:
1. Normalize all financial amounts to INR.
2. Support rupees, lakhs, and crores.
3. Normalize ISO and DD/MM/YYYY dates.
4. Detect duplicate filings by ID and content.
5. Detect revised accounts.
6. Use explicitly revised accounts as the primary record for a financial year.
7. Preserve original records for evidence.
8. Detect conflicting filings and missing values.
9. Do not silently replace missing data with zero.
10. Do not interpolate missing financial years.

Add Vitest unit tests for:
- Unit conversions
- Date conversions
- Duplicate detection
- Revised filing selection
- Unknown units
- Missing financial values

Do not modify the raw JSON.

Return a clear explanation of the normalization rules and the test results.

**Checkpoint\:** The chart and timeline should now use normalized data instead of raw records.

---

# 5\. Phase 3 - Business storytelling

(M3 · Insights)

Now make the company understandable to a business owner.

## Step 1: Financial calculations

Create `src/lib/calculations.ts`\.

```ts
export function profitMargin(
  revenue: number,
  profit: number
): number | null {
  if (revenue === 0) return null;

  return (profit / revenue) * 100;
}

export function revenueGrowth(
  previous: number,
  current: number
): number | null {
  if (previous === 0) return null;

  return ((current - previous) / previous) * 100;
}
```

Do not calculate growth when the prior year is missing.

Also distinguish between\:

- Actual growth
- Growth after a suspicious anomaly
- Growth where data is incomplete

## Step 2: Create insight rules

Create `src/lib/generateInsights.ts`\.

Start with deterministic rules\:

- Revenue increased or decreased.
- Profit changed from loss to profit.
- Profit margin improved or declined.
- Revenue dropped sharply.
- Revenue recovered after a decline.
- The company reported its highest revenue.
- Financial data contains an unusual change.

### Design decision: Rule-based insights instead of AI

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Consistent, reproducible business explanations |
| Constraint | A fixed dataset and no paid AI API |
| Trade-off | Less conversational and less flexible |

You don't need an LLM to generate meaningful insights from a small set of financial records.

For example\:

> Revenue fell sharply in 2023-24, followed by a strong reported recovery in 2024-25. The scale of this movement makes it important to verify the underlying filings.

That is a more responsible narrative than claiming the company collapsed and recovered for a particular business reason that the filings don't establish.

## Step 3: Design the chart

Use Recharts.

Chart components\:

- `LineChart`
- `Line`
- `XAxis`
- `YAxis`
- `Tooltip`
- `Legend`
- `CartesianGrid`

### Design decision: Revenue and profit on one chart

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Helps compare revenue and profitability across years |
| Constraint | Revenue and profit have different scales |
| Trade-off | Profit may appear visually small |

For the MVP, use a single INR axis and allow profit to be shown below zero.

If readability suffers, upgrade to a dual-axis chart or separate revenue and profit charts. Don't hide negative profits.

## AI coding prompt for Phase 3

**document: **

Implement Phase 3: Financial storytelling and business insights.

Use the normalized financial dataset.

Create:
- src/lib/calculations.ts
- src/lib/generateInsights.ts
- src/components/RevenueProfitChart.tsx
- src/components/FinancialCards.tsx
- src/components/InsightCards.tsx

Requirements:
1. Calculate revenue growth.
2. Calculate profit margin.
3. Detect loss-making financial years.
4. Detect changes from loss to profit.
5. Detect unusual revenue changes.
6. Identify latest and highest reported revenue.
7. Create a responsive Recharts visualization.
8. Show revenue and profit with clear currency formatting.
9. Keep negative profits visible.
10. Generate deterministic insight text.
11. Never invent business causes for financial changes.
12. Handle missing or zero values safely.

Use concise business language that can be understood by a non-technical reader.

Add tests for financial calculations and insight rules.

**Checkpoint\:** The page should now explain the financial journey, not just visualize it.

---

# 6\. Phase 4 - Anomaly detection and explainability

(M4 · Trust and transparency)

This is your strongest differentiator.

The app should explain not only what it detected but also how the issue affected the final story.

## Step 1: Define anomaly categories

Create `src/types/anomaly.ts`\.

```ts
export type AnomalyType =
  | "duplicate"
  | "revised"
  | "unit"
  | "date"
  | "financial_spike"
  | "financial_drop"
  | "missing_data"
  | "chronology";

export interface Anomaly {
  id: string;
  type: AnomalyType;
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  filingIds: string[];
  actionTaken: string;
  displayedValue?: number;
  originalValue?: number;
}
```

## Step 2: Build anomaly detection

Create\:

`src/lib/detectAnomalies.ts`

Recommended checks\:

| Anomaly | Detection method | Action |
|--------|--------|--------|
| Duplicate filing | ID and content comparison | Exclude duplicate from calculations |
| Revised accounts | Explicit revision marker | Use revised record |
| Mixed units | Different unit fields | Normalize all to INR |
| Revenue decline | Large year-over-year decline | Flag; retain original |
| Revenue spike | Large year-over-year increase | Flag; retain original |
| Missing year | Gap in available accounts | Mark as unavailable |
| Loan chronology | Repayment filing before registration | Flag inconsistent sequence |
| Invalid values | Impossible or missing fields | Exclude from calculations only when invalid; explain |

### Design decision: Flag vs. correct

| Aspect | Decision |
|--------|--------|
| Importance | Very high |
| Impact | Prevents the application from presenting suspicious figures as unquestionably accurate |
| Constraint | The dataset doesn't provide enough evidence to establish the true value |
| Trade-off | The chart may still show a suspicious number |

**My recommendation: keep reported financial figures unless there is a defensible record-selection reason to prefer another filing.**

For example, the 2023-24 revenue is ₹8.91 lakh, whereas 2022-23 reported ₹6.38 crore. This is a dramatic change.

You should not replace the 2023-24 revenue with an estimated value. Show it and flag it.

## Step 3: Build the anomaly panel
[![Accounting Software Philippines | AI-Native ERP | HashMicro](https://images.openai.com/static-rsc-4/-f9xyGvKLRS6zdqlk-iKQCR_GcmJiTL-SQS7AQhvMUg20JCWOXCdVhOFpLfJfpDkHTLAfOZlufTxXq6PTMKwayMySkwUvhnRX5ebq8x-dF4MlMiYko9utad5MCKQGp_KRKFSRJBz8KGbmAETaeLS3k1KeL248bZ4-9dlpA9roPShcRyWOdPWnyNSVayB6gYR?purpose=fullsize)](https://www.hashmicro.com/ph/accounting-software)

Each anomaly card should contain\:

- Severity
- Anomaly title
- Filing ID
- Financial year or date
- What was detected
- How the application handled it
- Link to original filing

Example\:

**Unusual revenue decline**

(High)

Financial year 2023-24 · Filing S1239

Previous reported revenue

## ₹6.38 Cr

Current reported revenue

## ₹8.91 L

---

Revenue declined by approximately 98.6%. The value is retained as reported, but flagged for review because the change is unusually large.

Resolution: No automatic correction. Original value retained.

## Step 4: Add a data-quality summary

At the top of the anomaly section, display\:

- Total anomalies detected
- High-severity anomalies
- Duplicate records
- Revised filings
- Unresolved data issues

Make sure the numbers come from your detection engine, not hardcoded UI values.

## AI coding prompt for Phase 4

**document: **

Implement Phase 4: Transparent financial anomaly detection.

Create:
- src/types/anomaly.ts
- src/lib/detectAnomalies.ts
- src/components/AnomalyPanel.tsx
- src/components/AnomalyCard.tsx
- src/components/DataQualitySummary.tsx

Inspect the actual filings JSON and normalized data.

Requirements:
1. Detect duplicate filings.
2. Detect revised accounts.
3. Detect large revenue changes.
4. Detect missing financial years.
5. Detect date and chronological inconsistencies.
6. Detect missing or invalid financial values.
7. Assign anomaly severity using documented rules.
8. Preserve reported values unless an explicit record-selection rule applies.
9. Record the resolution action for every anomaly.
10. Provide evidence links to the original filing.
11. Generate a data-quality summary dynamically.

Do not automatically infer a corrected revenue or profit figure.

Implement deterministic rules and unit tests.

Explain which anomalies are detected in the supplied dataset and which remain unresolved.

**Checkpoint\:** Every suspicious number should have a reason for being flagged and a clear treatment.

---

# 7\. Phase 5 - Timeline and filing explorer

(M5 · Evidence and company history)

The timeline should connect financial changes with company events.

## Step 1: Convert filings into timeline events

Create `src/lib/buildTimeline.ts`\.

The event builder should classify filings into\:

- Incorporation
- Financial accounts
- Annual return
- Share allotment
- Loan registration
- Loan repayment
- Director joined
- Director left

Example event\:

```ts
{
  id: "S1077",
  date: "2019-02-15",
  type: "share_allotment",
  title: "Shares allotted",
  description: "15,000 shares allotted, raising ₹45 lakh.",
  filingId: "S1077"
}
```

Do not invent a business explanation for why the company issued shares or changed directors.

## Step 2: Create timeline components

```text
CompanyTimeline
    └── TimelineEvent
          ├── Date
          ├── Event title
          ├── Description
          ├── Event type
          └── Filing detail trigger
```

## Step 3: Add a filing explorer

When a user clicks an event\:

- Open a modal or expandable panel.
- Show the original filing ID.
- Show the filing date.
- Show the form type.
- Display the original JSON fields.
- Display any normalization or anomaly notes.

### Design decision: Timeline with evidence

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Makes financial insights traceable to source |
| Constraint | Raw filings have different levels of detail |
| Trade-off | Some events require more explanation than others |

Use a modal or expandable card instead of navigating to a new page. This preserves the storytelling flow.

## AI coding prompt for Phase 5

**document: **

Implement Phase 5: Company timeline and filing explorer.

Create:
- src/lib/buildTimeline.ts
- src/components/CompanyTimeline.tsx
- src/components/TimelineEvent.tsx
- src/components/FilingExplorer.tsx

Requirements:
1. Convert every relevant filing into a timeline event.
2. Sort events by normalized filing date.
3. Classify incorporation, accounts, annual return, share allotment, loans, and director changes.
4. Connect events to their original filing IDs.
5. Allow users to inspect original filing data.
6. Display normalization and anomaly notes where applicable.
7. Use a responsive vertical timeline.
8. Keep the timeline concise and readable.
9. Do not invent explanations unsupported by filings.
10. Handle multiple events on the same date.

Use accessible modal or expandable panel interactions.

**Checkpoint\:** A user can move from a business insight to the filing that supports it.

---

# 8\. Phase 6 - Responsive design and visual polish

(M6 · Product quality)

Now improve the experience without changing the underlying financial calculations.

## Recommended design system

**Midnight Ink**

\#111827 · Primary text and headings

**Growth Blue**

\#2563EB · Revenue charts and key links

**Profit Green**

\#16A34A · Positive financial indicators

**Loss Red**

\#DC2626 · Losses and critical anomalies

**Warning Amber**

\#F59E0B · Unusual data and unresolved issues

Use a light background with subtle borders and plenty of whitespace.

## Design decision: Editorial layout vs. dashboard layout

| Aspect | Editorial financial report | Traditional dashboard |
|--------|--------|--------|
| Importance | Very high for this challenge | Medium |
| Impact | Encourages users to follow the story | Encourages scanning many metrics |
| Constraint | Limited space for secondary information | Can become crowded |
| Trade-off | Less dense, more narrative | More metrics, less storytelling |

**Choose the editorial layout.**

The challenge is about telling a company's story, not monitoring a business in real time.

## Responsive rules

```text
Mobile
  ↓
Company header
Financial summary
Revenue / Profit chart
Key insights
Timeline
Data quality
Filing explorer

Tablet
  ↓
Two-column financial cards
Larger chart
Timeline
Anomaly summary

Desktop
  ↓
Wide company header
Three or four summary cards
Full chart
Insights alongside chart where appropriate
Timeline and filing explorer
Data quality section
```

Use CSS Grid and Flexbox instead of fixed widths.

### Design decision: Mobile-first

| Aspect | Decision |
|--------|--------|
| Importance | High |
| Impact | Prevents desktop-only design assumptions |
| Constraint | Chart labels and dense filing details need adaptation |
| Trade-off | Requires more layout testing |

## AI coding prompt for Phase 6

**document: **

Implement Phase 6: Responsive UI and visual polish.

Refine the existing Company Story application.

Requirements:
1. Create a clean editorial financial report design.
2. Use mobile-first Tailwind CSS.
3. Support mobile widths of 375px and above.
4. Support tablet and desktop layouts.
5. Use a consistent color and spacing system.
6. Ensure revenue, profit, losses, and anomalies are visually distinguishable.
7. Make charts responsive.
8. Avoid fixed-width layouts.
9. Add accessible focus states and keyboard interactions.
10. Use semantic HTML.
11. Add subtle transitions only where useful.
12. Keep financial information more visually important than decorative elements.

Do not change financial calculations or anomaly handling.

Test the layout at mobile, tablet, and desktop sizes.

**Checkpoint\:** The application should look polished without compromising clarity or correctness.

---

# 9\. Phase 7 - Testing and deployment

(M7 · Submission-ready)

## Step 1: Add unit tests

You already installed Vitest.

Add a test script in `package.json`\:

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "build": "tsc -b && vite build",
    "dev": "vite"
  }
}
```

Test these functions\:

| Test | Expected behavior |
|--------|--------|
| INR conversion | Correctly converts rupees, lakhs and crores |
| Date parsing | Handles ISO and DD/MM/YYYY |
| Duplicate detection | Detects identical S1081 records |
| Revision selection | Uses S1171 as primary 2021-22 record |
| Profit margin | Correctly handles positive, negative and zero revenue |
| Revenue growth | Correctly handles positive, negative and missing values |
| Anomaly detection | Flags the 2023-24 revenue decline |
| Timeline | Sorts events chronologically |

## Step 2: Run checks

```powershell
npm run test
npm run build
npm run dev
```

## Step 3: Deployment

Initialize Git\:

```powershell
git init
git add .
git commit -m "Build company financial storytelling MVP"
```

Push to GitHub\:

```powershell
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Deploy on\:

- [Vercel](https://vercel.com/?utm_source=chatgpt.com)
- [Netlify](https://www.netlify.com/?utm_source=chatgpt.com)

Choose the repository, configure the build command as `npm run build`, and the output directory as `dist`\.

### Design decision: Static hosting

| Aspect | Decision |
|--------|--------|
| Importance | Medium |
| Impact | Simple deployment and no server costs for this project |
| Constraint | Data is public and fixed |
| Trade-off | No server-side editing or dynamic database updates |

---

# 10\. All major design decisions - impact and constraints

This is the decision matrix I would use to guide the project and prevent unnecessary complexity.

| Decision | Importance | Impact | Constraint / Trade-off |
|--------|--------|--------|--------|
| React + TypeScript | High | Maintainable components and safer data processing | More setup than plain HTML |
| Vite | Medium | Fast development and build | No built-in backend |
| Local JSON | High | Deterministic, free data source | No live data updates |
| Normalization layer | Very high | Correct financial calculations | More processing code |
| Preserve raw records | Very high | Traceability and auditability | More data to manage |
| Revised filing priority | Very high | Correct primary financial record | Requires revision rules |
| Duplicate detection | High | Prevents double counting | ID alone is insufficient |
| Rule-based insights | High | Reproducible and explainable | Limited to defined rules |
| Anomaly detection | Very high | Makes suspicious data visible | Cannot establish true values |
| Single revenue/profit chart | High | Easy comparison | Profit scale may look small |
| Editorial layout | Very high | Supports one-minute storytelling | Less dashboard density |
| Mobile-first design | High | Works on phone and desktop | Extra responsive testing |
| Filing explorer | High | Supports evidence-based storytelling | Adds UI complexity |
| Unit tests | Very high | Prevents silent calculation errors | Takes initial development time |
| Static deployment | Medium | Simple and cost-effective | No live database |

## 11\. What to implement first vs. later

(Must have)

**MVP**

JSON loading, normalization, summary cards, revenue/profit chart, timeline, responsive layout.

---

(Should have)

**Quality and trust**

Duplicate detection, revised filings, anomaly panel, data-quality summary, filing explorer, testing.

---

(Could have)

**Enhancements**

Export PDF, shareable report, interactive year filters, dark mode, additional financial ratios.

---

(Avoid initially)

**Overengineering**

AI-generated financial conclusions, forecasting, database, authentication, live company API, complex backend infrastructure.

---

# 12\. Suggested development schedule

Assuming you work on it consistently\:

| Day | Work | Output |
|--------|--------|--------|
| Day 1 | Setup + MVP layout | Initial working page |
| Day 2 | Data types + normalization | Clean financial records |
| Day 3 | Financial calculations + charts | Financial story |
| Day 4 | Anomaly detection | Data-quality panel |
| Day 5 | Timeline + filing explorer | Evidence-based story |
| Day 6 | Responsive design + polish | Professional UI |
| Day 7 | Tests + deployment + README | Submission-ready project |

This is an approximate schedule, not a guarantee. AI-assisted development can speed up the implementation, but debugging data handling and checking financial correctness still deserve time.

## My final recommendation

Build this in the order\:

**MVP → Data correctness → Financial storytelling → Anomaly detection → Evidence explorer → Responsive polish → Deployment.**

Do not let your coding assistant build the entire website in one enormous prompt. Use it phase by phase, inspect the files it changes, and run tests after each meaningful step.

A useful next step is to establish the actual design and data architecture before coding. That means creating a **single master implementation prompt for your AI coding assistant, plus a component-by-component build sequence and acceptance checklist**, so you can use it as the project blueprint throughout development.One important dataset-specific rule: the loan repayment filing S1190 is dated June 2019, while the loan registration S1102 is dated January 2020. Your application should flag this chronology inconsistency, but it should not assume that the loan itself was necessarily created in 2020. These are filing dates, not necessarily the underlying transaction dates. fileciteturn0file0

This distinction is exactly what makes the project a trustworthy financial storytelling application rather than just a charting dashboard.

## Prompt:
12/26/2026, 11:12:25 PM

in three days time constraint

## Response:
12/26/2026, 11:12:26 PM · gpt-6

With a **3-day deadline**, we should reduce scope and prioritize a polished, working product over a large feature set.

# Company Filing Story - 3-Day Development Plan

(Target: Submission-ready in 3 days)

## Scope for 3 days

| Feature | Priority | Decision |
|--------|--------|--------|
| Company story overview | P0 | Must build |
| Revenue &amp; profit chart | P0 | Must build |
| Financial year timeline | P0 | Must build |
| Mixed unit normalization | P0 | Must build |
| Duplicate &amp; revised filing handling | P0 | Must build |
| Anomaly detection panel | P0 | Must build |
| Mobile responsive UI | P0 | Must build |
| Filing explorer | P1 | Basic expandable details |
| Unit tests | P1 | Core calculations only |
| PDF export | P2 | Skip |
| AI-generated insights | P2 | Skip |
| Backend/database | P2 | Skip |
| Financial forecasting | P2 | Skip |

## Day 1 - MVP + Financial Data Processing

(Goal: Working application)

### Morning: Setup and UI

- Create React + TypeScript + Vite project
- Install Tailwind CSS, Recharts and Lucide
- Add provided JSON
- Build company header and overview
- Build financial summary cards
- Create responsive page structure

### Afternoon: Data processing

- Create filing TypeScript interfaces
- Normalize rupees, lakhs and crores
- Normalize filing dates
- Identify duplicate S1081
- Select revised 2021-22 filing S1171
- Generate clean financial-year records

### Evening: Chart

- Revenue line chart
- Profit line chart or combined visualization
- Tooltips
- Losses below zero
- INR crore formatting

**Day 1 deliverable\:** A working financial story page that correctly loads and displays the data.

## Day 2 - Storytelling + Anomaly Detection

(Goal: Business intelligence)

### Morning: Company timeline

Implement\:

- Incorporation
- Share allotment
- Loan registration and repayment
- Director changes
- Annual accounts
- Annual returns

### Afternoon: Business insights

Implement rule-based insights\:

- Revenue growth
- Profitability changes
- Loss-making years
- Strongest reported year
- Revenue anomalies
- Missing financial years

### Evening: Data quality panel

Detect and explain\:

- Duplicate filing
- Revised accounts
- Mixed units
- Suspicious revenue decline
- Loan chronology inconsistency
- Missing or invalid financial values

**Day 2 deliverable\:** A page that tells the company's story and explains suspicious data.

## Day 3 - Responsive Polish + Testing + Deployment

(Goal: Submission-ready)

### Morning: UI polish

- Refine typography and spacing
- Add clear positive and negative financial colors
- Improve chart tooltips
- Make timeline compact and readable
- Add expandable filing details

### Afternoon: Responsive testing

Test\:

- 375px mobile
- 768px tablet
- 1440px desktop

Fix\:

- Horizontal overflow
- Chart readability
- Card spacing
- Timeline layout
- Modal or accordion usability

### Evening: Final checks

- Run unit tests
- Validate calculations
- Run production build
- Fix console errors
- Deploy to Vercel
- Create GitHub README with screenshots and project explanation

**Day 3 deliverable\:** A live, polished, responsive financial storytelling website.

---

## Recommended architecture for the deadline

```text
src/
├── components/
│   ├── CompanyHeader.tsx
│   ├── FinancialCards.tsx
│   ├── RevenueProfitChart.tsx
│   ├── CompanyTimeline.tsx
│   ├── AnomalyPanel.tsx
│   └── FilingDetails.tsx
│
├── lib/
│   ├── normalizeFilings.ts
│   ├── currency.ts
│   ├── calculations.ts
│   ├── generateInsights.ts
│   └── detectAnomalies.ts
│
├── types/
│   ├── filing.ts
│   └── anomaly.ts
│
├── App.tsx
└── index.css

public/
└── data/
    └── filings.json
```

## Design decisions under a 3-day constraint

| Decision | Importance | Impact | Constraint |
|--------|--------|--------|--------|
| React + Vite | High | Fast setup | No backend features |
| Local JSON | High | No API development | Static dataset |
| Recharts | High | Fast chart development | Limited custom visualization |
| Rule-based insights | High | Explainable results | No natural-language AI |
| Single page | High | Less routing work | All content must be organized well |
| Expandable filing details | Medium | Evidence without another page | Less advanced exploration |
| Tailwind | High | Fast responsive styling | Avoid excessive custom CSS |
| No authentication | Low | Saves development time | Public report only |
| No database | Low | Simple deployment | No dynamic updates |

## My recommended work allocation

**Data processing and correctness**

Normalization, revisions, anomalies

## 30%

**UI and financial storytelling**

Cards, charts, timeline, narrative

## 35%

**Responsive design and polish**

Mobile, desktop, interactions

## 20%

**Testing and deployment**

Validation, build, README

## 15%

**One important rule\:** Don't spend half of Day 1 prompting an AI to generate a beautiful UI. Get the data pipeline working first, then build the UI around reliable financial records.

I can give you a **3-day execution blueprint with exact hourly tasks, terminal commands, and sequential AI coding prompts that you can follow directly in VS Code.**

## Prompt:
12/27/2026, 7:38:53 PM

yes give me 3 days plan in phases

## Response:
12/27/2026, 7:38:58 PM · gpt-6

# 3-Day Development Plan: Financial Storytelling Challenge

**Goal\:** Build a responsive web app that turns Tarangini Packaging Private Limited's filings JSON into a compelling, evidence-based one-minute company story.

The challenge is not just making charts. It is showing that you can **understand messy data, handle inconsistencies responsibly, and communicate business insights clearly.**

## Project scope and priorities

(P0) **Must deliver**

- Revenue and profit by financial year
- Company growth story and timeline
- Data normalization across rupees, lakhs and crores
- Duplicate and revised filing handling
- Anomaly detection with explanations
- Responsive mobile and laptop UI
  
  ---
  
  (P1) **Add if time permits**
- Interactive filing explorer
- Clickable anomaly details
- Animated story sections
- Additional financial insights
  
  ---
  
  (P2) **Do not build in 3 days**
- AI-generated financial analysis
- Authentication and database
- Forecasting or financial predictions
- PDF report export
- Admin dashboard

**Tech stack\:** React + TypeScript + Vite + Tailwind CSS + Recharts + Lucide React.

Use the supplied JSON locally. No backend or paid AI API is needed.

## Day 1 - Data Foundation + MVP

(Target: A working financial story page with correct data)

### Phase 1.1 - Project setup (30-45 min)

Run in PowerShell\:

```powershell
npm create vite@latest company-story -- --template react-ts
cd company-story
npm install
npm install recharts lucide-react
npm install -D vitest
npm run dev
```

Configure Tailwind using the current Vite integration. Avoid tutorials based on older Tailwind v3 setup.

**AI coding prompt\:**

**standard: **

Set up a React + TypeScript + Vite financial storytelling application.

Requirements:
- Use a clean, responsive React architecture.
- Use Tailwind CSS for styling.
- Use Recharts for financial charts.
- Use Lucide React for icons.
- Create reusable components and separate data processing logic from UI.
- Do not add a backend, database, authentication, or AI API.
- Keep the design polished and editorial, like a financial report/story rather than a generic admin dashboard.

First create the folder structure and explain each file before implementing the page.

### Phase 1.2 - Define the data model (45 min)

Create\:

```text
src/
├── types/
│   └── filing.ts
├── lib/
│   ├── normalizeFilings.ts
│   ├── calculations.ts
│   ├── detectAnomalies.ts
│   └── generateInsights.ts
├── components/
├── App.tsx
└── index.css

public/
└── data/
    └── filings.json

tests/
```

Keep the original JSON intact. The normalized dataset should be a separate output.

**Important data rules\:**

- Rupees, lakhs and crores must convert to a common unit.
- Duplicate filings should be detected.
- Revised filings should be prioritized for primary reporting.
- Missing financial years must remain missing, not become zero.
- Original records should remain accessible for traceability.

### Phase 1.3 - Build normalization logic (1.5-2 hours)

**AI coding prompt\:**

**standard: **

Implement a robust financial filing normalization module in TypeScript.

Requirements:
1. Support financial values in rupees, lakhs, and crores.
2. Convert revenue and profit into a consistent INR value.
3. Parse ISO dates and DD/MM/YYYY dates.
4. Identify duplicate filings using filing IDs and financial content.
5. Detect revised filings and select the revised record for the primary financial series while preserving original filings.
6. Preserve raw filing records for auditability.
7. Do not silently modify suspicious values or fabricate missing years.
8. Return normalized financial data and data-quality warnings.

Write unit tests for unit conversion, date parsing, duplicate detection, and revision selection.

Use the supplied JSON as the source data.

### Phase 1.4 - Build the MVP interface (2-3 hours)

Components\:

- CompanyHeader
- FinancialCards
- RevenueProfitChart
- CompanyTimeline placeholder
- AnomalyPanel placeholder

Initial screen structure\:

[![How to Build in Public as a Founder (+20 Examples)](https://images.openai.com/static-rsc-4/qnIBgfB7Y3QfoSy5qkNquOK8Cw6WuanijW9EaCBgI1QM_MSPvCyVvhqXqvlK_3kirpp_OhMMFNfEQu5zBmKwCUazUfLqe5XIg-fMBBWk-LbWyrA5IHQ5kSgdXweu5Djqz3dVsMUhR3NXwWGtjWhXB-_Y-jPu_iMudftn7YeFGqb4u09az7UyJ-65lAsRQ-io?purpose=fullsize)](https://www.failory.com/blog/building-in-public)

[![Financial Analytics Dashboard Template | Lovable](https://images.openai.com/static-rsc-4/IDiBD1tUZiWDcdDqBSxvA1okrzhTJ2j4KtIW9AgrHKYefsS_Kb47ukaM8na3DQfSlhBmviOWqmFn9kleRGe47o3qT3rEvKyGZDAHXXYmOTaRQdhpq7_yEKn-ycY9f9YfzLC_CK8fXnph13jNi-IGsZWIgGbrS6xEfBR9gb0dokeB0QRtoiqXxGnldWlPxsDd?purpose=fullsize)](https://lovable.dev/templates/apps/internal-tools/financeflow-financial-analytics-dashboard-template)

[![cfreport - AFAS Jaarverslag 2025 - Pagina 4](https://images.openai.com/static-rsc-4/QfNwO7Wsb0nmyrvlf_mkY2nDlg50ddLEz-Kfsvs4itfcBh08e8pcCcrgw_j9sO5A8Ao0NcRTQ88eLIZqWTve9NNRvuOvRfFhAjQoE0ycdm-LGyk9iXJ6tWe1Ybzqc0xkbdqg8cinAkLrBbQRUCWYw6x5QdobD3xJr9yLsUhT5cJxpvdF4idnTtNF-GLoN0Mb?purpose=fullsize)](https://view.publitas.com/cfreport/afas-jaarverslag-2025/page/4)

[![SmartCraft Q1 2025 slides: 23% ARR growth amid construction market headwinds By Investing.com](https://images.openai.com/static-rsc-4/ljoXBdAY0NgGR8SV92DBbifyW_Q1-CNeppTVAygpBb2DA5lGWBKqtThfAHnf-0u1ws26S-i6-XTxq56YoZBP3m5k2LM6w62hf1ZqS9NTfgfsqfb38FGvtJwTN7IdEz2of5SO7Cbf3UCBzyDAPX6RmI_Xpkz7oTejPz8h225WbUNnAhiydLHseJK3vWcaPvH6?purpose=fullsize)](https://www.investing.com/news/company-news/smartcraft-q1-2025-slides-23-arr-growth-amid-construction-market-headwinds-93CH-4026954)

[![Bedah Saham RLCO: Profil Bisnis, Prospek &#038; Kinerjanya - Ajaib](https://images.openai.com/static-rsc-4/1Nq6TagHk1hzSYaUEl56dhY4ksLd_Ns5TkDekDjKC1ZB1fo4TkMgHHUEsMMpTiKWW9-JivpRm4rLslqFWyiYmrzLDTkNWyfE7qKUJCJX8crRfzBr0PlmPu_UdD7gx7ulvpjYrdlMM4jSzg-jJlvLpSusiuTJIvKvbfvuRHzpT703uTSn-mfDMxx8vGD4ldEw?purpose=fullsize)](https://ajaib.co.id/belajar/saham/bedah-saham-rlco)

[![Bronn Accounting Hero Design | Hero Section Design Design](https://images.openai.com/static-rsc-4/cRN5f6Sn5beTK9xJdNkuC5_glmsIe7Vwpno3FsrjHVDdn-dLQLl2Ib6p1TLaT6CKLRGloRo8lf8kBRvwjcDL44StWg5V4jdR-XE_POIyaNz4b4g_b7xuD469AutDOltblUgVrJ7-JP2g1A5Arbl78j5AymKxHtMYTzJ5eOw0cX3fepnehEUDLo94mxNTPGUF?purpose=fullsize)](https://www.unsection.com/section/bronn-accounting-hero-design)

[![Quorum Q2 2025 slides reveal improved profitability amid debt reduction strategy By Investing.com](https://images.openai.com/static-rsc-4/7DjdZt4DVdjYp8ky-SH86v_uZjJyU1rp0tJHQkpjX2BLEIkc_x-9F7wOX-ZMKqWksrzIL4s7bG_jHXYKF6Q4aXsG2o7iA1_ABt3FoQM4lZ_PearkHJpAsXUSIHZdDPXGwfIrcJKoFNt4wlsnF0rhNd4VYC6arJg3CveAfbs_BVTaaEzedq7jA47vb_RGrW49?purpose=fullsize)](https://in.investing.com/news/company-news/quorum-q2-2025-slides-reveal-improved-profitability-amid-debt-reduction-strategy-93CH-4983716)

[![Karat — Banking, Cards & Financial Tools Built for Growing Businesses](https://images.openai.com/static-rsc-4/oeuYxwHF-xAMpIKaHebHqybEPaeI2OPrlWofAsTAwUMWlMM0ECDA277QN2t5ESgJK60GCNNzBRp_l3bt0CvYWKJSL_C_eHKy0nKpibwLULbgwVRMg5r5c4QbPJYV1q1kyQYLT9yizvz3Tlh4hLzxxB3iWJQwesNy6HXssaFNgVQjKtah9fJahpSBNjtAsX_b?purpose=fullsize)](https://www.trykarat.com/)

[![Image](https://images.openai.com/static-rsc-4/eTVLWY57cNipSvZ_MPpvR5DLLamaZlXWPRBNZT6q5C00U2hb7RoC8rz4aYyCUdJVap3UoD37I-49fztj2ZDlS51B18J_B9zGgne3WjDyxE0VIsMOYQr9K8it5daT0BXi8khdK71HzV9To27UO6cKHYDahYYaCr_gG9T6ceV_qRqxi_roSDfbW_1_CZSo2LqS?purpose=fullsize)](https://www.g2.com/products/fincome/reviews)

[![Annual Reports - Golden Agri-Resources](https://images.openai.com/static-rsc-4/bfBRApyiix_YiB9eNWIDsLblM_ctPNnbD-rVk6gfUp2uMIixFhCBU6qOsBaNEjbHoA-vED8_hUaRsrNxXPpGAyXkutbwIX78z9ba6Kv8OZGGrJZ5Q3Rm3mgqM8uPg-5iCIH0I2YybjOpeK5e5NQR8__D5wqvI73ed2W9_roukQp_bx6zI3XE2Z3TkRPxVU_r?purpose=fullsize)](https://www.goldenagri.com.sg/investors/financial-highlights-reports-presentations/annual-reports/)

[![Landing Page Hero Section UI Design by Designji - Expert @ Logo Design and Branding on Dribbble](https://images.openai.com/static-rsc-4/UTzVZeUsUTlUxS8MTAwqi2mACjnQ5LxUHqIbs7nYFpCovF57GZCSuM9_O9X3-FAIJOeA4dW3DkFyWUyOFDN2x0JHEgQW7ZvSq7oOYmO7idapCvyp8PWcAOMYu78iGqFHqoXRH8LQZJaP0r8bKFzwYygRfBcKMo1yTr175JbKv83HiYiao0UokzGCrqMTySk9?purpose=fullsize)](https://dribbble.com/shots/25266820-Landing-Page-Hero-Section-UI-Design)

[![line-chart-3 - Charts - Token UI Blocks | Bunch of shadcn/ui base/ui radix/ui Components, Blocks & Templates](https://images.openai.com/static-rsc-4/OZRlYCZzvP69hXWtcWIyatf0UFMvQh0tCNo1FukSAvZDgoPq8rhqUCI2qulJLjtowEoNtZaNGXmYy9K4REcTvU6gyMoVfNMD9LVzbQWFPKG08wSBvoSW3vV2m3eNFHWcZixe71dG3tY_Wc9deubzwqwrjCsL95awb4ci7XUyObG_QOijt5jza8BOum0N0bjo?purpose=fullsize)](https://toui.dev/blocks/charts/line-charts/line-chart-3)

[![Itera Q3 2025 slides: 7% revenue growth with AI-powered cloud services leading By Investing.com](https://images.openai.com/static-rsc-4/D9FI_E9RMMDCCxslRbFAEAj2K3Hm8dE1vGMxdyXHTXORfRgm5u-TKgx5an6cIAvgcbUB0xC68F0bTuVbLmliYzddx6VgHwpJdusjpRIMo78zeeZMwHr2bUrViqco71VTDIRc4C-4kaXx3Yx_W5vcxnLbVg7PbXaySRIOqk1aepgfdkjIRXEcvFvDvNDE1IJ6?purpose=fullsize)](https://in.investing.com/news/company-news/itera-q3-2025-slides-7-revenue-growth-with-aipowered-cloud-services-leading-93CH-5061663)

[![Revenue-Tracking-and-Management Design by MC-UIUX for Master Creationz -Global UI UX Design Studio on Dribbble](https://images.openai.com/static-rsc-4/OxRWxyqvxYTd_DAbJ-YZ-yGtqT3uusQ6R08v_U8yYezo3Z2zKAd7ch9MjhCuDacl4bgQHraLVEMsPklbojTcrD5GAdN_Y4YA2GijyFZa-f64WyzGG7aWoLO_mgZjtNu45GaMGSAFZHdONc2rnuCyo0pFzOe5lyuQhmgjLwDpISN3R4RE9vNBQHxGI8UONFg3?purpose=fullsize)](https://dribbble.com/shots/23500683-Revenue-Tracking-and-Management-Design)

[![Carlisle Companies: Lift Vs. Valuation Drift; Initiate Hold (NYSE:CSL) | Seeking Alpha](https://images.openai.com/static-rsc-4/yQqDBBaidM8gpBC1dtmp59vk0Zqlwh04dxz1iBcN5pXtauGLxZXXHiDxz9hO18uVnIL7LXuCJzfqS7jFnUgeMexUdl4TBpT54SOad-rTBZOgGWcHW9doWNiH7io_kFxK7M-yoi2fyzHMYfqXapeYLWG1WAjoJwa3R1wvErAKcdVVB1XJfszf5ozQuczDkzz0?purpose=fullsize)](https://seekingalpha.com/article/4790788-carlisle-companies-lift-vs-valuation-drift-initiate-hold)

**AI coding prompt\:**

**standard: **

Build the first version of the financial storytelling page.

Include:
- Company name and incorporation date
- A short company overview
- Latest reported revenue, profit, and profit margin cards
- Revenue and profit chart by financial year
- Loading and error states for JSON data
- Responsive layout for mobile, tablet, and laptop

Use the normalized data from the data-processing module. Keep the chart readable and do not hide negative profit values.

Use a premium editorial visual style, clear typography, restrained colors, and generous spacing.

Do not invent company facts or business explanations.

**Day 1 checkpoint\:** You can load the dataset and show correct revenue/profit values on a working page.

---

## Day 2 - Storytelling + Anomaly Intelligence

(Target: Turn the page into a one-minute financial story)

### Phase 2.1 - Calculate financial insights (1-1.5 hours)

Create calculations for\:

- Revenue growth year-over-year
- Profit margin
- Loss-making years
- Transition from loss to profit
- Highest reported revenue
- Unusual revenue changes
- Missing financial periods

Use deterministic rules instead of an AI API.

**AI coding prompt\:**

**standard: **

Implement a financial insights engine in TypeScript using normalized filing data.

Generate evidence-based insights:
- Revenue growth and decline
- Profitability changes
- Loss-to-profit transitions
- Highest reported revenue
- Profit margin changes
- Unusual financial movements
- Missing reporting periods

Each insight must contain:
- A short title
- A concise explanation
- Relevant financial years
- Supporting values
- Severity or importance

Never infer why revenue or profit changed unless the filings explicitly support that reason.

Handle zero, negative, and missing values safely. Add unit tests.

### Phase 2.2 - Detect and explain anomalies (1.5-2 hours)

Your dataset has several important data-quality cases\:

| Issue | Correct handling |
|--------|--------|
| Duplicate S1081 accounts filing | Detect and avoid double counting |
| Revised FY 2021-22 filing | Use revised values in main chart; retain original for history |
| Mixed financial units | Normalize to INR |
| Missing FY 2020-21 | Show a reporting gap, not zero |
| FY 2023-24 unusually low reported revenue | Flag and retain original value |
| Loan repayment filing precedes loan registration filing | Flag filing-date chronology; don't assume transaction chronology |

The FY 2023-24 revenue is ₹8.91 lakh, followed by ₹1,124.6 lakh in FY 2024-25. This is a very unusual jump, but you must not assume the earlier figure is wrong or automatically correct it. fileciteturn0file0

**AI coding prompt\:**

**standard: **

Implement a rule-based anomaly detection module for the company's filing data.

Detect:
1. Duplicate filing records
2. Revised filings
3. Financial unit inconsistencies
4. Unusually large revenue/profit changes
5. Missing financial years
6. Filing-date chronology inconsistencies
7. Negative profit and unusual profit margins

Each anomaly should include:
- Type
- Severity
- Short title
- Explanation
- Filing IDs
- Original and normalized values when relevant
- How the application handles the anomaly

Important:
- Never silently correct a suspicious financial value.
- Never infer the actual transaction date from the filing date.
- Never treat missing accounts as zero.
- Keep all original records accessible.

Add tests for the anomaly rules.

### Phase 2.3 - Build the filing timeline (1-1.5 hours)

Show company events such as\:

- Incorporation
- Annual accounts
- Share allotment
- Loan registration and repayment
- Director departure and joining
- Annual returns

Add expandable filing details with the original JSON and normalization explanation.

**AI coding prompt\:**

**standard: **

Build an interactive company filing timeline using the supplied JSON.

Display:
- Incorporation
- Accounts filings
- Annual returns
- Share allotments
- Loan registration and repayment
- Director changes

Sort events by filing date and provide expandable details.

For financial filings, show the normalized revenue and profit alongside the original values and units.

Use clear event icons, compact descriptions, and responsive mobile layout. Do not invent events or explanations.

### Phase 2.4 - Create the one-minute narrative (1 hour)

The story could follow this sequence\:

1. Tarangini Packaging was incorporated in 2016.
2. Its first reported financial year showed a loss.
3. Revenue grew and the company became profitable.
4. The company later reported another loss in FY 2019-20.
5. Reported performance recovered in FY 2021-22 and later.
6. FY 2023-24 showed an unusual reported revenue decline.
7. FY 2024-25 reported its highest revenue and profit in the dataset.

The narrative should have supporting figures and context. Avoid unsupported claims about causes or business strategy. fileciteturn0file0

**Day 2 checkpoint\:** The page tells the company's financial story, shows its timeline, and explains anomalies transparently.

---

## Day 3 - Polish + Testing + Deployment

(Target: Submission-ready product)

### Phase 3.1 - UI polish (2 hours)

Improve\:

- Hero story section
- Financial KPI cards
- Chart labels, tooltips and legends
- Timeline layout
- Anomaly panel
- Filing explorer
- Loading and error states

Design priority: **clear storytelling, not excessive dashboard widgets.**

**AI coding prompt\:**

**standard: **

Polish the existing financial storytelling website without changing its underlying calculations or data handling.

Make the experience feel like a professional editorial financial report.

Improve:
- Visual hierarchy
- Typography
- Spacing
- Chart readability
- Story section transitions
- Timeline design
- Anomaly cards
- Filing detail interactions

Ensure negative profits remain visible and data anomalies are clearly communicated.

Do not add unnecessary features or rewrite working business logic. Prioritize readability and responsiveness.

### Phase 3.2 - Responsive testing (1-1.5 hours)

Test at these widths\:

| Device | Approx. width |
|--------|--------|
| Mobile | 375px |
| Large mobile | 430px |
| Tablet | 768px |
| Laptop | 1366px |
| Large desktop | 1920px |

Check\:

- No horizontal scrolling
- Charts resize properly
- Cards stack correctly
- Timeline remains readable
- Buttons work on touch
- Text does not overflow
- Anomaly details are readable on mobile

### Phase 3.3 - Unit tests and validation (1-1.5 hours)

Prioritize tests for the financial logic\:

```text
✓ Unit conversion
✓ Date parsing
✓ Duplicate detection
✓ Revised filing selection
✓ Revenue growth calculation
✓ Profit margin calculation
✓ Missing year handling
✓ Anomaly detection
```

Run\:

```powershell
npx vitest run
npm run build
```

Fix build errors and the most important logic bugs before adding anything new.

### Phase 3.4 - Deployment (1 hour)

Deploy to Vercel or Netlify.

For Vercel\:

1. Push project to GitHub.
2. Import the repository into Vercel.
3. Confirm framework is Vite.
4. Deploy.
5. Test the live URL on mobile and laptop.

**AI coding prompt\:**

**standard: **

Prepare this Vite React TypeScript project for production deployment.

Check:
- JSON loading from the public directory
- Production build
- Missing environment variables
- Console errors
- Broken routes or assets
- Responsive behavior
- Accessibility basics

Create a concise README including:
- Project overview
- Tech stack
- Data normalization approach
- Anomaly detection rules
- Main features
- Local setup commands
- Deployment URL placeholder

Do not introduce a backend or paid services.

---

## Final 3-day schedule

| Phase | Time | Deliverable |
|--------|--------|--------|
| Day 1: Setup + data + MVP | 6-8 hrs | Working financial dashboard |
| Day 2: Insights + anomalies + timeline | 6-8 hrs | Complete company story |
| Day 3: UI + tests + deployment | 6-8 hrs | Submission-ready website |

## Prioritize by impact

(30%) **Data correctness**

Normalization, duplicate detection, revisions, and anomaly handling.

---

(35%) **Storytelling and UI**

Financial chart, company timeline, key insights, and a compelling narrative.

---

(20%) **Responsive polish**

Mobile layout, chart readability, and interactions.

---

(15%) **Testing and deployment**

Correct financial calculations, production build, live URL, and README.

**My strongest recommendation\:** Use AI to generate components and tests, but personally verify every financial number and every anomaly explanation. That is the part that will distinguish a credible financial story from an attractive but unreliable dashboard.

If you want, I can next give you a **strict Day 1 task-by-task execution checklist with the exact VS Code AI prompts in the order you should run them.**

## Prompt:
12/27/2026, 8:35:01 PM

above work is done till now tell me how much objective we have achived till now and tell me what to build next

[Attachment: Pasted text(2).txt]

## Response:
12/27/2026, 8:35:02 PM · gpt-6

# Progress Assessment - Financial Storytelling Challenge

Based on your Phase 2 implementation report, you've completed a substantial part of the **data engineering and validation foundation**\. The normalization and validation pipeline is well ahead of the visual storytelling layer.

Your next priority should be integrating this pipeline into the UI and making the data quality work visible to the challenge evaluator.

## 1\. Objectives achieved so far

| Objective | Status | Assessment |
|--------|--------|--------|
| Normalize rupees, lakhs and crores | (Complete) | Converts financial values into INR |
| Normalize multiple date formats | (Complete) | ISO and DD/MM/YYYY with validation |
| Preserve original filing data | (Complete) | Audit trail and metadata |
| Detect duplicate filings | (Complete) | Identical and conflicting duplicates |
| Detect revised accounts | (Complete) | Revision selection implemented |
| Select primary accounts | (Complete) | Revised filing or latest filing rules |
| Detect conflicting financial data | (Complete) | Warnings for revenue/profit conflicts |
| Detect missing values | (Complete) | Missing values aren't replaced by zero |
| Avoid financial year interpolation | (Complete) | Missing years remain missing |
| Unit and integration tests | (Complete) | Report states 102 passing tests |
| Connect normalized data to UI | (Next) | Not yet confirmed |
| Financial chart and company story | (Next) | Not yet confirmed |
| Anomaly explanation panel | (Next) | Logic and UI still need confirmation |
| Interactive filing timeline | (Next) | Still to build |
| Responsive polish and deployment | (Next) | Still to verify |

fileciteturn1file0

## 2\. How much of the challenge is achieved?

**Data normalization and validation**

Strong foundation, comprehensive rules and tests

## 100%

**Complete challenge product**

Includes UI, storytelling, responsiveness and deployment

## \~35%

These are approximate progress estimates based on the implementation report, not a code audit. Your UI and deployment status may already be further along.

**What this means\:** You have completed a technically important phase. But the challenge asks for a compelling financial story, so the data pipeline alone won't demonstrate the full product value.

## 3\. What to build next - Phase 3

(Priority: Connect your data pipeline to the actual product)

### Phase 3.1 - Build the financial data integration

**Importance: Critical**

Create a single data flow\:

```text
filings.json
    ↓
normalizeFilings()
    ↓
validateFilings()
    ↓
Select primary accounts
    ↓
calculate financial metrics
    ↓
React UI
```

Create a hook such as `useCompanyData.ts` that exposes\:

- Normalized filings
- Primary financial records
- Validation warnings
- Duplicate groups
- Loading and error states

**AI coding prompt\:**

**standard: **

Integrate the existing financial normalization and validation modules into the React application.

Use the existing modules:
- currency.ts
- normalizeDates.ts
- normalizeFilings.ts
- validateFilings.ts

Create a reusable useCompanyData hook that:
1. Loads filings.json from the public data directory.
2. Normalizes the filings.
3. Runs validation.
4. Selects primary financial accounts.
5. Exposes normalized financial data, validation warnings, duplicate groups, and loading/error states.

Do not rewrite or duplicate the existing normalization logic.

Make the hook reusable by all UI components and ensure TypeScript types are correct.

### Phase 3.2 - Build the financial dashboard

**Importance: Critical**

[![Image](https://images.openai.com/static-rsc-4/illAPhEBHpndvfsw2LtD98kJqFCL4YjwlKuWmKkYf0APaxnPV-QpOhseV3hGvKxaPh4fKJ-m2lz5uOsGxG6xSaMi93Mok_w6phsNEV5ZHOSiw2RDKVuEeQH_tyuubqDOQlcUPVdGvT_OCUqxUPN2QbbpaTElDiftWkd5d086y_rPabJMsbeeBqMg4FaQ6h-I?purpose=fullsize)](https://www.capterra.com/p/215737/Bookkeeper360/)

[![Executive Business Dashboard Template Canva Powerpoint KPI Analytics Report Dark Light Mode - Etsy](https://images.openai.com/static-rsc-4/2tWZYdQ_MrHmlDu7_E1Rshx8NUQ8wL2Pf9qwaLKrMrnTlxRTdxFEUmJDqQApgaVFS2MzFDzxYNuLBz3eydkSk-PPp6IKqWDtZrI2eLyCXx5EgIxPrk0Z0f6cX8ZSO9SpvG31qbXyQwpLwaqUB1BRn7h1zpjtOIPx6-DDUwwm-WOAi_9h5pfG1oN7xfwtlv5b?purpose=fullsize)](https://www.etsy.com/listing/4501347088/executive-business-dashboard-template)

[![Executive KPI Report Power BI](https://images.openai.com/static-rsc-4/4baRoDTc8u1DkMRwuujjiterbJIDfjK0Fve5_oNHU3seq4C2Tdsk2yJA75AnvcRs8HjbMdAxyI4zqBbgPb6kvhVYkbqPe6VpejzLT-AJQOXTbzIe5dvoe-WBKLwLwFltxbo66lTNXSyhtHU25MnmdHjKJxeYXVdwW7ez62G115YipVJlpbU-JPHcUawL8aLb?purpose=fullsize)](https://zoomcharts.com/en/microsoft-power-bi-custom-visuals/dashboard-and-report-examples/view/executive-kpi-report-power-bi-2)

[![Opendoor Technologies Inc. (OPEN) Analysis with StockOracle™ September 2025](https://images.openai.com/static-rsc-4/2SjkJncmlvDTCZQapFV97GevexQnsEEIzqw-h5xRVi7CF_l7Ui4u9Nbw6KIN2ifHFPPAM1PZfJAe416NXUnGZ4r8DfML2KaM6ADtE4hbd8kFxod8NrgbQBbGOioaugYSW-iPJht0Z97opWoOtkRTFN_EbCBjhpdxo7D4wPEp3ZPq9BGl031DZ3rENe_3F9P6?purpose=fullsize)](https://www.stockoracle.com/blog/opendoor-stock-analysis-stockoracle)

[![Factora](https://images.openai.com/static-rsc-4/TvZslc5bVtFln8TYcwS6c2--p_0BDuNc6pMZOERpREQUGJUO0JBj4htzZ7Nk4yWJmZy8HiKNMQAthrVtiqmftLa8Nrvc_dEjVz3QDoyy8vyPrk1ceOtBsrSaeJ-t1c0-F4LWuhEAbAebIPRmcLRQM7wMCX3Y4tm8DFbBBARK-zXe3MYQZ0EY5zURLwrUNP_5?purpose=fullsize)](https://www.factora.eu/)

[![Research stocks with fundamentals, ratios and portfolio context | STOK Terminal](https://images.openai.com/static-rsc-4/7dh791sTsnBAylS-qq2q9Sko8zF4jJsUqd8Hqa2YgypVGwdV-p1k5YbD8Q8Z3tpbrd2i6vknF-dt11G1MChLvRgnkw_VnQHnAPvSQUD8Bd_SZ4QJq2eEw-vmDi0rtSNZUCo_arEx7E6vzna1ozbu7wv54uz3bMTyH7XiocXSmM4LmgDCcpa0qC0NsmlATp8-?purpose=fullsize)](https://stokterminal.com/)

[![Revenue & Profitability Dashboard - Microsoft Fabric Community](https://images.openai.com/static-rsc-4/aVFK7PZ3ht45ZXC7M1cULRDSQb7y2_CBOfEiYcZAtwRVLlrzy_N3XxLrbO5a92SDuB_Pflj4KFvzkuRn3WKhmFcM0Y3XpqrA3SYVSeatJiMeBDlvRikNcYS2OQqkKhhCNXIyre7U87R2iWRwVB79TILQ5Ni7BxukJxYSRZYiMOO4ZSjWqKr71ISW7KxzqNyL?purpose=fullsize)](https://community.fabric.microsoft.com/t5/Data-Stories-Gallery/Revenue-amp-Profitability-Dashboard/m-p/4780272)

[![How to Build a No Code Dashboard for Your Workplace | Glide Blog](https://images.openai.com/static-rsc-4/2hGVu7sMvxRS4FeXVCy6d4VCrfYGbIl39DDA-leef9meSbKNXQgHongy7rVZ1y0FFA0kObZPiSxTpy6tSWpGgFpYnk-WYCDrehhsRKWHStm_vX7Zd29YLpvw48tSDLEAqTx4p9F4F_eAaA-pEKIwQl0ELvuwwPOB-Ol84SXzTBX4MgalIMk844_h1cjUk6g9?purpose=fullsize)](https://www.glideapps.com/blog/build-a-no-code-dashboard)

[![GitHub - dudd203204/PJ-02-Mart-Management-FE: Project for SE.100 and SE.357 · GitHub](https://images.openai.com/static-rsc-4/f4fjgiDp2SAQLFAMsh0gvVIfzcELyInFfEcsKKBGgMXezaQ46WUMRwBkQG1YTwdf4IQ-p2FeKESSphx23MTBVm5i6HUWZShoMkwQraCRWTi6-8lw7BYN69XT6qC7XA1-qWdSRIVKOFPpCpBCNUiuDiGHVwZdhl8R5hHHxn7Gz5Fxp_WEgAhf2OvGF1pv_zVt?purpose=fullsize)](https://github.com/Dudd-UIT/PJ-02-Mart-Management-FE)

[![Power BI Business KPI Dashboard](https://images.openai.com/static-rsc-4/H1HEVNXjmjFRer-1y1Pzg4Gtryv0c20JJ_JUA-zAcEzBmJhcufpdbY0nGRV8k8kZwdKuR2KlenMP0N82OgT1ojTUQZdZ5k2JHHIW_m2fw7MIg_1dKM3zooTt7V_JYsgFtER7qF1dUqYuH3mipa8LhQccf3nXvdw9BbYL7R2qVFFqnNChQGWCwNvOfe2-wYCb?purpose=fullsize)](https://zoomcharts.com/en/microsoft-power-bi-custom-visuals/dashboard-and-report-examples/view/power-bi-business-kpi-dashboard)

[![【iOS】損益レポートの見方と活用アイディア – freee ヘルプセンター](https://images.openai.com/static-rsc-4/0EttWs30nS9mMgqM08PkK3ycDAS5Qu2WZNOIDGAz1lQt9QRiMnMwi9CTDPY8LT1Y1zQM7QQt1jqsQVLFwJN2gLZzrnkWLkiMIW1xYU64cEtJpcN3ANuvpYEICgC8nkgiNnbr2QQhaEgauwoVwx1MbM33zXxYX9V1N7GzHSTbaw3Uscc9zGpgyn9tuqEceKma?purpose=fullsize)](https://support.freee.co.jp/hc/ja/articles/115004183526--iOS-%E6%90%8D%E7%9B%8A%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88%E3%81%AE%E8%A6%8B%E6%96%B9%E3%81%A8%E6%B4%BB%E7%94%A8%E3%82%A2%E3%82%A4%E3%83%87%E3%82%A3%E3%82%A2)

[![Business Performance Dashboard | DataFlip - Microsoft Fabric Community](https://images.openai.com/static-rsc-4/7L50DT_1nMxjYG6YdwjtOYGl7Avyq_7PgIPtolFisOWElM5QvNEYErPrPKOl5uWhYJOa9BSt1yMXX-NC0WMoc6_mjEu5bgcqtYav_jq43s07LjJMBTRV0-2bI5ai8G6ZYAQFrxargZYgJh_ANERs0k8dECUFqEBJwC11Y91n2WzqgoCKhcn5vOGy-zxkqrvS?purpose=fullsize)](https://community.fabric.microsoft.com/t5/Themes-Gallery/Business-Performance-Dashboard-DataFlip/td-p/5194662)

[![Hashy Manifest Apps: Build Your Personalised Dashboards | HashMicro](https://images.openai.com/static-rsc-4/mEVI15oElJSS6_XthxGUF94Tg3c6vZa0XxULI6n6hsAsFDt91XHQtY6op7DJQyjZxs0JmWuZpPOV3AHc4KNdwA7kNSajRZ4P7zSIYhP6k2xT0Js-pt2hCMo3vSxH-rV2brbuppGfuJa0CegR1pUB1uKi_GRgsECk3Gre_PZA8KC_sGUAzp_QH8msSBSxbPug?purpose=fullsize)](https://www.hashmicro.com/au/ai-apps)

Build these components\:

| Component | What it displays |
|--------|--------|
| CompanyHeader | Company name, incorporation date, short introduction |
| FinancialCards | Latest revenue, profit, profit margin |
| RevenueProfitChart | Annual revenue and profit |
| GrowthInsights | Revenue trends and profitability changes |
| DataQualitySummary | Number of detected issues |

**AI coding prompt\:**

**standard: **

Build the financial dashboard using the existing normalized and validated company data.

Include:
- Company profile and incorporation year
- Latest reported revenue and profit
- Profit margin
- Annual revenue and profit chart
- Revenue growth and profitability insights
- Data quality summary

Use primary financial filings only for the main financial chart.

Clearly display financial years, units, and negative profits. Handle missing financial years without treating them as zero.

Use Recharts and create a polished, responsive financial storytelling UI. Do not hardcode company financial values.

### Phase 3.3 - Build anomaly intelligence

**Importance: Very High**

You already have validation logic. Now give it a visual interface.

[![data.world Reviews 2026: Details, Pricing, & Features | G2](https://images.openai.com/static-rsc-4/ujjw3CRTR2AA2EdccUzQYnf1VGkhqzFqFX-dl1eDPh80RnxeD2qUPzsgbks4DUL-T1HqzG6le8dT8ujO8xZOujXFVqmYmrJe7OwazmkLkHzc4j8XMKkKo9_6g6EedT5MhRF2xaZQ469sh-3i112ILgFYIYXbjWgW1cpsOqQ7dUwERhlKo5EmwdbVPRMM8XU5?purpose=fullsize)](https://www.g2.com/products/data-world/reviews)

[![Image](https://images.openai.com/static-rsc-4/r4qL2tCP-MsQ3kn3KeabD2jWnwA7GlIubpsb2zOcYprRMg0Lh46GlqLuXCBBOoD8-HH8dSpL5oWiNzEs-eAupi5DGrxmY9deGmQ_K1sacNcWCngNJBhERAqo5nxWMeeyi2kGxrZqXkf3hGE9gVDcDel06hfbRRkcG8jKj43l3eaGykuojngMQkdCSXgKsG9j?purpose=fullsize)](https://docs.gaiodataos.com/use-cases/financial-anomaly-detection)

[![The complete data quality workflow: Introducing Issues and Dashboard | Bigeye](https://images.openai.com/static-rsc-4/gnQhLbSMSzb-Y35NzkcVLpI2xBLex_GnhD-_Z0cjFG5knbae8AMcxnIceVrkEymx2QPGAWu8HKvSI9Cl7F1pf2rmWBhUn5D_9O9uhguQUnEVpbFNA5TEjoN9uGXDEgnH4ShgbwkOsLJ1AN-JRzIDIfxqRq3C5-anBM591xgAk1HPcqHXNwFh_0ldCv_pG3pT?purpose=fullsize)](https://www.bigeye.com/blog/the-complete-data-quality-workflow-introducing-issues-and-dashboard)

[![Intriq AI | AI for Corporate Finance Advisors](https://images.openai.com/static-rsc-4/owwnA1dwlAO5RS-rjiGXTMmFbBldHegwVT0ocGGuH0vtR8cSJ8EtPy4KDV7mLNDlwKS1yIriyETo21ZqU8UQ84drqzssYQtUwvumG5PMcju-PmQ2zL3jruagZzjEtZb7biYVTH9Sz_r14R63upD-9uPNOltXqliUmUmzy7SBuNTDSozQRMQi7Xd7If_WZssS?purpose=fullsize)](https://website.production.v3.intriq.uk/)

[![Anaplan Anomaly Detector Agent](https://images.openai.com/static-rsc-4/ULSKi3CM30cFz2Weir4JFs52olDmQvJN8Q0-bjGBJNeiKpjs7q0Hm-ruC3XddTsw36d6VGlII10MasBmB3uUhrF6KNvKCsUa8Xhg-yCLZVbH7PIqq06ACP4NapL8BLzlr8TrqyRN74UUpt0wcoqPYPnKzZwqlWbwxvxgUdMMI506hokhTSLfZJMoZ4oZjEuf?purpose=fullsize)](https://www.anaplan.com/platform/anomaly-detector-agent/)

[![Image](https://images.openai.com/static-rsc-4/5sCgWhysbIvZWDQGXQ1t_asxLEdG8npxwnIipg-b2lvIoAmLkqZdX3Cry-71RBuDxgVBnY5_X5rip4TUG6Pq2QeqFT4jY0cPz0dtsyedO15lwXGR6QB4cvYvxbrVWnSqEGXV2bMBH7i3plMvSJoHtFJ8L4gKMw340llqrMygoeMENc8nOFJfbRrE9KsrVLsm?purpose=fullsize)](https://docs.gaiodataos.com/gaio-dataos-portuguese/casos-de-uso/financial-anomaly-detection)

[![Datazone](https://images.openai.com/static-rsc-4/TwUk1t30TUQmI0sk2--Vf8drF8k1ETGJE6hcvg91FvxoRLPIn2CT__EMBQN3UdnIXlYPP4khu4QnTlyGLh9OGknDXFnkH_7WW9jzWF3-GqRLZrH33c5iYYpG-H5OUz9oFC94R-qfX9FAA5NUKA0Sy-GkrWXO-VWUUb-jjFhUTBR4fnQXwUPDP_-ROOGWw6nq?purpose=fullsize)](https://www.datazone.co/solutions/use-case/financial-audit-intelligence)

[![Data Quality Management Solution - OvalEdge](https://images.openai.com/static-rsc-4/8g6pX58H3EVg8ApW2BpbpfkL-1EviBzoDjC92o_V19e7P1Rxv6FxUUM_1r0oO_afT10u7BrfKBIJp94yI-PdhSKpB2ZZp7WUQUdsGK4-z_KAXnaKdTdruKUZyL5AG18nKDdag934Tc35yGDeh_rK7XeWj55Kg5inKTukDp1q95Gfg6KJidUpCe6DfghbFgcG?purpose=fullsize)](https://www.ovaledge.com/data-quality)

[![HealthTech Web Platform by ProArea UI/UX & Branding for ProArea Digital Agency on Dribbble](https://images.openai.com/static-rsc-4/TS9Yj5Eoh-nOQcEPHr7ok5arsK-D1a_OZTiZqZWxcAvzyup19yqjjK6Kyeh4iuR8AwFGvcyflI0udW0ybsKfy39npV_PxwpNRf81WpIL_xfUmAlrYm9oZKwHU8ubUdVDdMxuCKJogKx9rzx_xg3Hv5y6f1g0z2D32dIc741HJbb9-pxB8kcZ-nkxZHJAqvJK?purpose=fullsize)](https://dribbble.com/shots/27353975-HealthTech-Web-Platform)

[![Jason Kuang](https://images.openai.com/static-rsc-4/BHB9ISnc7HahrqVrClqCpz4-_qoUzIZYPxtsaBbapcDPyOa2vocjcy-gX3SWNZbqIpRVw4zYUdtwHvbJ9_qdI4uHOOJYDEStDPBhNN4wIQVjehL6roDzQ9KBYpT_G8jyhYk6DWPHcyMzP473mD-qeDkmBwmcw63LqRwXztp4nHRbVe7ESLKPlwR7mCQKRO4_?purpose=fullsize)](https://www.jason-kuang.com/)

[![Data Observability Dashboards :: ONE DQ&C](https://images.openai.com/static-rsc-4/aV80wBuP00_yaqtr95nXasYgs9irjFUoXK9G754UWZx2A121-sC-wZCacwu1U9HWudJ_Wo3LsslmltRo2MGjv7KnNPVyzGaqgk1XtseSZ5lvYe47Ge0v1za1ECsXnfAOhQWoYoeIR0sGA1ppDGB35hGwShX0HDaHmjYcgIT5sJ7qxXUALggTR7fJec63WFBa?purpose=fullsize)](https://docs.ataccama.com/one/latest/data-observability/data-observability-dashboards.html)

[![Anomaly Detection - Cauzzy Marketplace](https://images.openai.com/static-rsc-4/fsBCX5Y9XGGxKtFMLuta80kK9O7HHBKAfR6Nn-JCjtkgpQeqSlAnyx3Sq0_-fB2vZ_K8ShiXj7zYZGtyRSymrBjLm4I1N25CWHuTOXvi8UDUZVvm_PaXZURSzObS6CuSSDJkc6HwFwIN5L11ojwpPEWpJgpsbwUjPJJW9l1uRaPE2AfF-ieHy-bgmKUdhH45?purpose=fullsize)](https://marketplace.cauzzy.ai/agents/anomaly-detection)

[![Validio for Data Quality Monitoring](https://images.openai.com/static-rsc-4/J2NwQcAKAGW3l-KE_lhvGYqgBq2ziSyA3qM-IMhmHezKs1m7ALSc22tDywyQuiYIkkifE34aNFqAfiMzmN6Y-7zH2jsQjOpNryB8Yx8oe5LoyUaTAV5yxCsTQA1SW3XfZPyapqT2ilSsI-KaTkv8f-DW3pd2K__kjxView-qO6bEQzKNuXekTxxFl6zNauRc?purpose=fullsize)](https://validio.io/use-case/data-quality)

[![The Ultimate Guide To Data Lineage](https://images.openai.com/static-rsc-4/fBe0SnUpn6RUsH5UlTBbLNS-0d5jntr7S2tA91G2uy67Q0dR6BRUs09xyePaaG9ZYRjwUqLDke-v_rzdGx9tvp9bzEucD8jFHg_6iyTbpZGI3sqi2lQ8Wby7DVNy0fIVyAfVG5xYH8f3NFz8e6JhXVitPKrBVaptDqy7UzZQJBqFLUl1QShLuJxuAi0LMuky?purpose=fullsize)](https://www.montecarlodata.com/blog-data-lineage/)

Create\:

- AnomalyPanel
- AnomalyCard
- FilingComparison
- DataQualitySummary

Show examples such as\:

- Duplicate filing S1081
- Revised accounts S1171
- Unusual FY 2023-24 revenue
- Missing FY 2020-21 accounts
- Loan filing chronology inconsistency

**AI coding prompt\:**

**standard: **

Build an anomaly intelligence panel using the existing filing validation output.

Display:
- Duplicate filings
- Conflicting accounts
- Revised filing history
- Missing financial values
- Missing financial years
- Unusual revenue and profit changes
- Filing-date chronology warnings

Each anomaly must include:
- Severity
- Filing ID
- Explanation
- Original value
- Normalized value where relevant
- How the system handled the issue

Allow users to expand an anomaly to inspect its evidence.

Do not invent corrections or silently change suspicious data.

Keep the panel responsive and visually clear.

### Phase 3.4 - Build the company timeline

**Importance: High**

Create a chronological timeline showing company events and accounts filings.

Each event should open a detail panel showing\:

- Filing date
- Filing type
- Filing ID
- Original record
- Normalized values
- Data-quality notes

**AI coding prompt\:**

**standard: **

Build an interactive company filing timeline from the normalized filing dataset.

Display incorporation, accounts, annual returns, share allotment, loan activity, and director changes.

Each timeline item should expand to show filing details, original JSON data, normalized financial values, and relevant validation warnings.

Sort by filing date, preserve the original filing evidence, and create a responsive mobile-first layout.

Do not invent events or business explanations.

## 4\. Recommended build order

1. **Integrate normalization into React** - make sure the app uses the actual pipeline.
2. **Build financial cards and chart** - make the company's performance understandable immediately.
3. **Build anomaly panel** - this is your key differentiator and demonstrates intelligent data handling.
4. **Build company timeline** - show how the company evolved over time.
5. **Add story sections** - turn financial insights into a one-minute narrative.
6. **Polish mobile UI, test, and deploy** - make it submission-ready.

## 5\. What I would focus on next

Your next deliverable should be\:

**A working dashboard that loads the real JSON, displays normalized financial data, and shows the data-quality warnings produced by your existing pipeline.**

Don't build more backend or normalization features unless you find a real bug. Your report already documents 102 passing tests and a fairly comprehensive validation system.

If you share the current UI/components status next, I can give you an updated progress estimate and a precise next-phase plan based on what's already implemented.

## Prompt:
12/27/2026, 9:16:25 PM

# Phase 4: Financial Storytelling UI

## 🎯 Objective

Transform normalized filing data into an evidence-based, compelling one-minute financial story for Tarangini Packaging Private Limited.

## ✅ Status: Complete

**All 170 tests passing** | **TypeScript: 0 errors** | **Build: Success**

---

## 📋 What Was Built

### 1. Financial Calculations Library
**src/lib/calculations.ts**
- Year-over-year growth calculations
- Profit margin analysis
- Loss-making year detection
- Large change detection (>50% swings)
- Data gap identification
- Peak value identification

**Key Feature:** Never replaces missing values with zero or negative data

### 2. Insight Generation Engine
**src/lib/generateInsights.ts**
- Generates compelling headlines
- Extracts financial insights
- Detects anomalies
- Creates timeline analysis
- Produces complete `FinancialNarrative`

**Output:** Evidence-based insights with filing references

### 3. UI Components
Four new editorial components:

**MetricCard** - Displays financial metrics with color-coded emphasis
**GrowthInsights** - Presents key insights with supporting data
**AnomalyPanel** - Lists detected anomalies and data gaps
**StoryLayout** - Main editorial layout combining all elements

### 4. Test Suite
**51 New Tests**
- 37 calculation tests (edge cases, null handling, sign preservation)
- 14 insight generation tests (narrative creation, anomaly detection)

---

## 🏗️ Architecture

```
Raw Filing Data
    ↓
useCompanyData Hook
    ├─ Normalize (Phase 2)
    ├─ Validate (Phase 2)
    └─ Select Primary
    ↓
generateFinancialNarrative()
    ├─ Calculate metrics
    ├─ Detect anomalies
    ├─ Extract insights
    └─ Create narrative
    ↓
StoryLayout Component
    ├─ Company Header
    ├─ Key Figures
    ├─ GrowthInsights
    ├─ AnomalyPanel
    ├─ Timeline Info
    ├─ Evidence Section
    └─ Disclaimer
```

---

## 📊 Story Structure

The financial story follows an editorial narrative arc:

```
1. COMPANY IDENTITY
   Company name, icon, "Financial Story" label

2. HEADLINE & SUMMARY
   Compelling headline based on performance
   2-3 sentence data quality summary

3. KEY FIGURES (4 Cards)
   • Peak Revenue (year + amount)
   • Highest Profit (year + amount)
   • Average Profit Margin %
   • Loss-making Periods Indicator

4. FINANCIAL INSIGHTS (Variable)
   • Revenue trajectory
   • Profitability trends
   • Margin analysis
   • Growth summaries

5. DATA OBSERVATIONS (Variable)
   • Large changes (>50%)
   • Loss-to-profit transitions
   • Profit-to-loss transitions
   • Missing data gaps

6. REPORTING PERIOD (Timeline)
   • Start year
   • End year
   • Years with data
   • Years missing

7. EVIDENCE SECTION
   • Filing count
   • Methodology
   • Data handling
   • Normalization info

8. DISCLAIMER
   • Report limitations
   • Recommended uses
```

---

## 🔐 Data Integrity

### Never Replaces Missing Values
```typescript
// ✅ Correct
const margin = (profit / revenue) * 100;
// Returns null if either is missing

// ❌ Never
const margin = (profit ?? 0) / (revenue ?? 0);
```

### Preserves Negative Profits
```typescript
// ✅ Correct - preserves sign
const change = (currentProfit - previousProfit) / Math.abs(previousProfit) * 100;

// Result: Negative profits result in negative margins
```

### Never Invents Explanations
- All insights are metric-based
- No speculation about business conditions
- No invented financial reasoning
- Facts only from actual filing data

### Supports Claims with Evidence
```typescript
{
  title: 'Peak Revenue',
  description: `Highest revenue in ${year}`,
  supportingData: { year, originalValue },
  value: amount
}
```

---

## 🎨 Design

### Editorial Aesthetic
- Premium serif fonts
- Restrained color palette (blues, grays, greens)
- Professional spacing
- Clear visual hierarchy
- No dashboard-like appearance

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly spacing
- Readable on all devices

### Accessibility
- Semantic HTML
- Color contrast ratios
- Readable font sizes
- Clear labels
- Logical tab order

---

## 📈 Calculations Reference

| Calculation | Formula | Handles |
|-------------|---------|---------|
| Revenue Growth | (Current - Prev) / Abs(Prev) × 100 | Negatives, zeros |
| Profit Growth | Same formula | Loss transitions |
| Profit Margin | (Profit / Revenue) × 100 | Negative profits |
| Peak Revenue | Max(all revenues) | Null values |
| Peak Profit | Max(all profits) | Negatives |
| Loss Years | Count(profit < 0) | Complete data |
| Data Gaps | Years between points | Continuity |

---

## 🧪 Test Coverage

### Calculation Tests (37)
- Growth calculations (positive, negative, edges)
- Margin calculations (negatives, zeros)
- Loss detection
- Large change detection
- Data gap detection
- Null/undefined handling

### Insight Tests (14)
- Headline generation
- Summary creation
- Key figure extraction
- Insight generation
- Anomaly detection
- Timeline analysis
- Empty data handling

### Total: 170/170 Tests Passing ✅

---

## 🚀 Usage

### Basic Usage
```tsx
import { useCompanyData } from './hooks/useCompanyData';
import { generateFinancialNarrative } from './lib/generateInsights';
import { StoryLayout } from './components/StoryLayout';

function App() {
  const { company, primaryAccounts, filings, loading, error } = useCompanyData();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  const narrative = generateFinancialNarrative(primaryAccounts, company);

  return <StoryLayout company={company} narrative={narrative} filings={filings} />;
}
```

### Calculations Only
```tsx
import { calculateRevenueGrowth, findHighestRevenue } from './lib/calculations';

const growth = calculateRevenueGrowth(1000000, 1500000);
// Returns: 50 (50% growth)

const peak = findHighestRevenue(filings);
// Returns: { year: '2020-21', value: 5000000 }
```

### Insights Only
```tsx
import { generateFinancialNarrative } from './lib/generateInsights';

const narrative = generateFinancialNarrative(filings, 'Company Name');
// Returns complete FinancialNarrative with all analysis
```

---

## 📁 Files Created

### Type Definitions
- `src/types/storytelling.ts` - Financial story types

### Libraries
- `src/lib/calculations.ts` - Financial calculations
- `src/lib/generateInsights.ts` - Narrative generation

### Components
- `src/components/MetricCard.tsx` - Metric display
- `src/components/GrowthInsights.tsx` - Insights display
- `src/components/AnomalyPanel.tsx` - Anomalies display
- `src/components/StoryLayout.tsx` - Main layout

### Tests
- `src/lib/calculations.test.ts` - 37 calculation tests
- `src/lib/generateInsights.test.ts` - 14 insight tests

### Modified
- `src/App.tsx` - Updated to use new storytelling

---

## 📊 Build Metrics

```
TypeScript Compilation:  0 errors ✅
Build Time:              ~585ms ✅
Tests:                   170/170 passing ✅
Test Duration:           ~1 second ✅
Production Ready:        ✅ YES
```

---

## 🔍 Quality Checklist

Data Integrity:
- ✅ Never replaces missing values with zero
- ✅ Preserves negative profit values
- ✅ Never silently corrects unusual values
- ✅ Never invents business explanations
- ✅ All claims supported by actual figures

Design:
- ✅ Responsive mobile and desktop
- ✅ Premium editorial aesthetic
- ✅ Clear visual hierarchy
- ✅ Restrained color palette
- ✅ Readable typography

Testing:
- ✅ 170/170 tests passing
- ✅ Edge case coverage
- ✅ Null/undefined handling
- ✅ Sign preservation
- ✅ Zero divisor handling

---

## 📚 Documentation

- **PHASE4_FINAL_SUMMARY.md** - Complete implementation details
- **PHASE4_README.md** - This file
- **PHASE3_INTEGRATION_COMPLETE.md** - React integration reference
- **PHASE2_SUMMARY.md** - Normalization reference

---

## 🎯 Key Achievements

✅ 51 new tests (all passing)
✅ Financial calculations library
✅ Insight generation engine
✅ 4 editorial UI components
✅ Premium storytelling design
✅ Responsive layout
✅ Complete data integrity
✅ Full TypeScript support
✅ Zero code duplication
✅ Production deployment ready

---

## 🚀 Next Potential Features (Phase 5)

- Interactive year comparison
- Filing-level detail viewer
- Export to PDF report
- Multi-company dashboard
- Advanced filtering UI
- Historical trend analysis

---

## 📖 Example Story

For Tarangini Packaging with 9 years of data:

**Headline:** "Growth Story from 2016-17 to 2024-25"

**Summary:** Financial records span 9 years (8 years with complete accounting data), showing mostly profitable operations.

**Key Figures:**
- Peak Revenue: ₹1,124.60 L (2024-25)
- Highest Profit: ₹102.30 L (2024-25)
- Average Margin: 6.5%

**Insights:**
- Revenue increased 92% over period
- Recovered from losses in 2019-20
- Consistent profitability in recent years

**Observations:**
- 476% revenue growth from 2022-23 to 2023-24
- Duplicate filing detected and handled
- Minor data gaps noted

---

## 🏁 Conclusion

**Phase 4 Complete:** Financial storytelling UI transforms normalized filing data into compelling, evidence-based narratives with professional editorial design.

**Production Ready:** All tests passing, build succeeds, TypeScript validated.

**Next Step:** Deploy and gather user feedback for Phase 5 enhancements.

## Response:
12/27/2026, 9:16:32 PM · gpt-6

# Phase 4 Review - Financial Storytelling UI

This is a major milestone. You've now completed the normalization foundation and the first complete storytelling layer.

**The project has moved beyond a data-processing prototype into a functioning financial storytelling application.**

Based on your report, you have\:

- 170 tests passing
- 0 TypeScript errors
- Successful production build
- Normalization, validation, calculations and narrative generation connected
- Editorial responsive UI with evidence-based insights

One thing to verify before submission: your example says 9 years of data, 8 years with complete accounting data, and a 92% revenue increase over the period. Make sure these are calculated from the intended primary filings and not from an incorrect baseline or a missing year. The reported FY 2023-24 value is especially unusual, so it should remain flagged rather than treated as a verified correction.

## 1\. Updated challenge completion estimate

| Objective | Status |
|--------|--------|
| Data normalization and validation | (Complete) |
| Financial calculations | (Complete) |
| Evidence-based narrative generation | (Complete) |
| Editorial storytelling UI | (Complete) |
| Responsive layout | (Reported complete) |
| Year-by-year financial visualization | (Verify / improve) |
| Filing-level evidence explorer | (Next) |
| Anomaly explanation and audit trail UI | (Next) |
| One-minute guided story experience | (Next) |
| Final live deployment and evaluation | (Verify) |

Overall challenge objectives

## \~75-85%

Estimated from your Phase 2 and Phase 4 reports, not an independent code review.

## 2\. What to build next - Phase 5

My recommendation is to avoid starting the optional features like PDF export or multi-company support yet.

Focus on **making the financial story interactive, verifiable, and judge-ready.**

### Phase 5.1 - Year-by-Year Financial Explorer

(Highest priority)

Build a chart that allows users to explore the company's financial journey.

Features\:

- Revenue and profit by financial year
- Hover tooltips with exact values
- Click a year to view its original filing
- Clearly show loss-making years
- Mark missing years
- Highlight revised accounts
- Show data-quality flags alongside affected years

**AI coding prompt\:**

**standard: **

Build an interactive Year-by-Year Financial Explorer for the existing financial storytelling application.

Use the existing normalized primary accounts and financial calculation libraries.

Features:
- Responsive revenue and profit chart using Recharts
- Tooltip showing financial year, revenue, profit, and profit margin
- Clickable financial year selection
- Selected year displays relevant filing details
- Highlight negative profit years
- Mark missing financial years without drawing them as zero
- Indicate revised accounts and anomalies
- Show original filing values and normalized INR values

Do not hardcode financial values or duplicate existing calculation logic.

Preserve the editorial design. Make it readable on mobile and laptop.

Add tests for year selection and chart data preparation.

### Phase 5.2 - Filing Evidence Explorer

**Importance: Very high**

Build an evidence viewer that lets users verify where the story came from.

[![Building With AI: From Better Prompts to Working Apps](https://images.openai.com/static-rsc-4/9mzpeynwzi8Qb1kMQy0KE3oqmFn9LHd5_BBBVy0GiKw-kFAL0HPwmM0Ys5L56ToPLKBvAO5dGneQ49F1_fjv-F7-G5kU4l4AnGN3GhH7D4eLehSRGfnMLEmgNawxvpJR08uhtI6nKHdDVx5xVlxy_y1Cv1Bfd-r2Ag4QiHkKZxPCVa3CMJOMP1TUeG923EEr?purpose=fullsize)](https://prime-tau-five.vercel.app/presentation.html)

[![Key Features | Qualytics](https://images.openai.com/static-rsc-4/VEu3_XK1AH_YqiV5SSHkSiikLUJc_8I5sp0xOh-R3tVhDlghP98IVVxzc71rOibY_jKkB5-simpMnGDXHTOTVzIsnKlQpvuPI-ZUr_eacXV0KaTq5wUnHEpUmCfQh24oisVO0K6axlMJy780RbLwpLEPkzkh0KiNIiaBy2hN80f3jUUYQ8vt1KHt5P6RvzlW?purpose=fullsize)](https://qualytics.ai/solutions/data-reconciliation/)

[![Filing Documents — edgar.tools docs](https://images.openai.com/static-rsc-4/unbgT5zYXmUNl9dhCKt5ScKPDykL5lFK56HICW4LjFq22_BEN9SIgCVUGSiaYUvKJSnwf1qi4hBT-flVg2Vw25_3Qyr9eBmHRO4ufMnGl2RiTvC0MLcbpTUq1UCwrqjKkZJvhLpOvR9pwkFvv-8425hOM6XhZ30Iywk0cQH6I8aRa5omRpRD_d96vUnXdPhj?purpose=fullsize)](https://app.edgar.tools/docs/features/filing-documents)

[![Che Cos’è un Audit Trail? La tua guida 2026 al | AuditReady](https://images.openai.com/static-rsc-4/0YJw0dE76a-ZoP9R8NBage8b0M2hJnHWruFqgBGZHfvjqa-aD6cHlzDY_ldw0f4UNnwEIir5apNNgs1z6mSOB8tkeJiADexFbDbV_bAD0T7CunKINclg0tfoFpN1xNjR4plyAgN_C9CbdZI756tRevr07-wYSNuAe7q8zKR1B5AvUJTVwI8WW-HwuwHXI2ow?purpose=fullsize)](https://audit-ready.eu/blog/what-is-an-audit-trail)

[![User Guide - iXBRL Viewer](https://images.openai.com/static-rsc-4/YgBKZdFA-6pI7N5rskh2p2FUajwQ-2WIZDolSvQcwRy6ziuQL-nwsCfPNI3I4s7cEUz7O0ESLKhwWdyabzfhiMCZ3BZH0Jok31osjc-dvaArZQsddfHcpKrVA9-vHUfw3TwIDB9194rtkRAsZzmkB4S_j1ILhqllnBB3c9GEkqm2YeGqLA0z1_e2SO7UHQCg?purpose=fullsize)](https://arelle-ixbrl-viewer.readthedocs.io/en/1.4.92/user_guides/user_guide.html)

[![Building with Palantir AIP: Data Tools for RAG / OAG - Robotic Content](https://images.openai.com/static-rsc-4/4YKrAFtPicd0pojIcatfPsFJRWakSYianCw3a-lo4B__z-90LW9etvtB0lsmX_6UpKwkTVViymd_2UjTou1HvvVKquFxExH97qwhx7D9pClRelzscN93VUeiF97l7BhxLfdxm9jEtOELh02YBl7oG0sh625tckrvQC-6yLh7EW633TglZTxQ51hzyZMekKMJ?purpose=fullsize)](https://roboticcontent.com/building-with-palantir-aip-data-tools-for-rag-oag/)

[![Marina Linchevska — Senior Product Designer | Fintech & AI](https://images.openai.com/static-rsc-4/zB_uP9W5rOzvN9-_rjpjulGcdPiB3EkwN5mQk2E4UEd_woPa-jAy2kJBx-hciJ2MntUTZAVtnCAio3n4w30gox88ENAsWbMjdU96ao6p2EEo9GkhmKx7oVQHGxOfSbY17Kheaz2xNQ5tASQgFkhKzv_fodlUtfAnDR1BsPD7HZigRht-MVeXKfYD5CycZsag?purpose=fullsize)](https://marinaii.lovable.app/case-study/audit-tracker)

[![Healthcare Data, AI & Analytics Consulting • Signal Forward](https://images.openai.com/static-rsc-4/zfVf_bVaVHMWoWrVyrn2KLUzuEeu0opXmwU7rx1NO7zwK5gQbfqQ9hceUn81s3fZpCNCX2d3LTUCtn6__aLbKedOafszhh2WdRtHQN32tn4BdHajRgfW51CK7M6Cy-O92iH477fBHhVDdcAOkp6dYV2saD2v3HG1e5OOqvHW7UGJtMbJXA46sNSgYTcEvPqL?purpose=fullsize)](https://signalforward.ai/)

[![Unit21’s 2025 Product Recap: The Future of Risk Control | Unit21 - Blog | Unit21](https://images.openai.com/static-rsc-4/UOQXOpexwMbhPIwRN47OTAaA8WHRpPNBG9M_sz98WRMyUAjqfa9ezJWCM-XLyiXNL4www-EpZgYVfR4Oz6z0zChOoFCmMHcUs4YRtX53rNiqTP48QPa0IFMHr6on80QkqVSHpKXkT0sEll-dI4q90RllaTvv8LZaSdB4Vyc0Pj50waKYk-b9EYqx9XhpStDP?purpose=fullsize)](https://www.unit21.ai/blog/2025-end-of-year-product-recap-the-year-of-the-risk-fighting-platform)

[![decube](https://images.openai.com/static-rsc-4/Ubda1OzVSkG-uX3E0JuTRSLDL8BbrThnWkg2Qh5gjwoDoxl0sBR3fbG3y_lZl9U4R0aZf5BfremJuFJbnHsRa2bIsXHH-LVp1gpn2cEX5HbMCQpyUbtwYe0hT38eI-19EGE8zDRB_hMOibG56hTYI5arcUS7EokleXoKDlLt-uqAA4Jt-Iy2YzShmERwYZ7O?purpose=fullsize)](https://bufferapps.com/beta-listing/decube)

[![2402.1 Fluence Release Notes - Full (February 25, 2024) – Fluence Technologies Help Center](https://images.openai.com/static-rsc-4/eK1Rtgivo2JCvKiwr1TJXw1Xz3g30JU_EyNm3FbmL-Uc4QXbNSCgqc7r5YGg--OfKHJsTL2vV8oX2NuGfCEm9Q3QNvn62Y7svw0MOxuO3gdSd3T-8VolRYouVjEa-yVrZw_OmYb9VEFjs6oj2ZSmMT-7WaBr23Gf_Cq_pROH66BCWUnMkqMWF6wquu2f4xpK?purpose=fullsize)](https://support.fluencetech.com/hc/en-us/articles/26112387786643-2402-1-Fluence-Release-Notes-Full-February-25-2024)

[![DataToInsights — AI Data Intelligence Platform](https://images.openai.com/static-rsc-4/PXlv5oThCnQpRamaeO8Nx16q0w9PZb9lKsGcZS7s4ehj1gsDsrHPTTT6xdNIIRvKNzhAFfWq1lHL7VHUb2JA0nH5UiXaGjCdP_KutZhym2USLGfN5ODFsvtbjJUziX4Bu9dBClritxgMU7RZqgEgWnSWkiczT7YoAn1OCKm-zx8XTHWomJMNyJqXdIyO9uxC?purpose=fullsize)](https://www.datatoinsights.ai/)

[![Declarative Data Management Platform | DataForge](https://images.openai.com/static-rsc-4/gINl__rkKNNcZaAJcqNWq8NIvbalx9DxssBA3u2OVaoRGRI11d2rnOsWPRWWlBsyxFTPK-dAOhDQv3fDSJvrl76gMF8ebQ23a3lRDIXYZFKSuc4qG0ZSzqHZnCaB12yHEOZ0N9_ms4-Lu2x1L1h6k0iUnKBhfljgkCTx3d4MxLEildv4fOOE2F7vlNEwzQGr?purpose=fullsize)](https://dataforgelabs.com/)

Features\:

- Search filings by ID or type
- Filter by financial year
- View original JSON
- View normalized values
- Show transformation notes
- See whether the filing is primary, duplicate, or revised
- Show warnings connected to that filing

**AI coding prompt\:**

**standard: **

Create a Filing Evidence Explorer for the financial storytelling application.

Use existing normalized filings and validation results.

Implement:
- Filing search by ID
- Filtering by filing type and financial year
- Expandable original JSON record
- Normalized values alongside original values
- Normalization metadata
- Primary, duplicate, and revised filing status
- Associated data-quality warnings

Users should be able to trace a financial claim back to its source filing.

Do not create a new data-processing pipeline. Reuse existing types and validation output.

Build responsive UI components and add tests for filtering and filing detail selection.

### Phase 5.3 - Anomaly Explanation and Audit Trail

**Importance: Very high**

Your anomaly engine exists. Now ensure every important issue is visible and understandable.

For each anomaly show\:

- What was detected
- Why it matters
- Which filing is involved
- Original value versus normalized value
- What the application did
- What it deliberately did not correct

**AI coding prompt\:**

**standard: **

Improve the existing AnomalyPanel to create a clear anomaly explanation and audit trail experience.

For each anomaly display:
- Anomaly category
- Severity
- Short explanation
- Filing ID and financial year
- Relevant original values
- Normalized values
- Detection rule
- Action taken by the application
- Whether manual review is recommended

Include examples of duplicate filings, revised accounts, missing financial years, unusual revenue changes, and filing chronology inconsistencies.

Do not invent corrections or unsupported business explanations.

Make anomaly details expandable and easy to read on mobile.

Reuse the existing anomaly detection logic.

### Phase 5.4 - One-Minute Guided Story

**Importance: High**

This is what makes your project memorable rather than just another financial dashboard.

Create a visual narrative sequence\:

1. **The Beginning** - Company incorporated in 2016.
2. **Early Performance** - Initial loss followed by growth and profitability.
3. **The Setback** - FY 2019-20 reported a loss.
4. **Recovery** - Subsequent accounts show improved performance.
5. **The Data Mystery** - FY 2023-24 shows an unusually low reported revenue.
6. **The Latest Picture** - FY 2024-25 reports the highest revenue and profit in the dataset.
7. **Trust and Transparency** - Explain the anomalies and how the system handled them.

Add a "Read the 1-minute story" button that takes users through these sections with smooth scrolling or simple story navigation.

**AI coding prompt\:**

**standard: **

Build a One-Minute Financial Story experience using the existing FinancialNarrative.

Create a short editorial sequence:
- Company beginning
- Early financial performance
- Profitability changes
- Financial setbacks
- Recovery
- Unusual financial data observations
- Latest reported performance
- Data integrity and limitations

Each section should contain a short headline, concise text, and supporting financial values.

Add a Read the 1-Minute Story button that guides users through the narrative.

Use existing narrative data. Do not invent business causes, strategy, or explanations.

Keep the experience accessible, responsive, and visually compelling.

Do not rewrite the existing narrative engine.

## 3\. Important data check before Phase 5

Your report's sample story contains a few numbers that deserve verification.

| Claim in report | What to verify |
|--------|--------|
| Revenue increased 92% over period | Check the start and end year used |
| 476% revenue growth from FY22-23 to FY23-24 | Check calculation and unit conversion |
| 9 years of data, 8 complete accounting years | Check what is being counted |

For example, the source dataset reports FY 2022-23 revenue of ₹6.38 crore and FY 2023-24 revenue of ₹8.91 lakh. That is a **large decline**, not 476% growth. The following FY 2024-25 value is ₹11.246 crore. These values must remain faithfully represented and anomalies explained rather than corrected without evidence. fileciteturn0file0

I would make a dedicated **financial narrative correctness test** before adding more UI features.

## 4\. Your next milestone

(Phase 5 target)

A judge should be able to\:

1. Understand the company's story in one minute.
2. Explore financial performance year by year.
3. Click a financial claim and inspect its source filing.
4. Understand what data issues were detected.
5. See exactly how the application handled those issues.
6. Use the application comfortably on mobile or laptop.

Once those are working, move to final responsive testing, production deployment, and a short demo video.

**Build Phase 5.1 first: the Year-by-Year Financial Explorer.** It will connect your existing calculations and narrative engine to the most important visual element of the challenge.

## Prompt:
12/27/2026, 9:18:03 PM

give me final ai coding prompt so its help me to build remaining objective

## Response:
12/27/2026, 9:18:05 PM · gpt-6

Here is a **single master AI coding prompt** you can paste into GitHub Copilot, Cursor, Claude Code, or another AI coding assistant. It instructs the agent to inspect your existing project, preserve completed work, and implement all remaining challenge objectives without unnecessary rewrites.

**document: **

# MASTER PROMPT - Complete the Financial Storytelling Challenge

## Role

Act as a senior full-stack engineer, data visualization specialist, financial data analyst, and UI/UX designer.

Your task is to complete my existing React + TypeScript financial storytelling application for a 3-day challenge.

The project transforms a fictional company's public filing JSON into a compelling, evidence-based one-minute financial story.

Company: Tarangini Packaging Private Limited.

Your goal is to finish all remaining challenge objectives while preserving the completed implementation, existing architecture, data integrity, and editorial design.

---

# 1. FIRST: INSPECT THE EXISTING PROJECT

Before writing or modifying code:

1. Inspect the entire existing project structure.
2. Read the current README and phase documentation.
3. Inspect the existing data types, normalization modules, validation modules, calculation libraries, narrative engine, React components, hooks, and tests.
4. Identify which features already work.
5. Identify incomplete objectives, UI gaps, bugs, and integration issues.
6. Check whether the existing financial chart, filing timeline, anomaly panel, and story layout already exist.
7. Avoid creating duplicate components or libraries.
8. Do not rewrite working modules simply to change their style or architecture.

Create a concise implementation checklist based on the actual repository.

Then proceed with implementation instead of stopping after the assessment.

---

# 2. EXISTING COMPLETED FOUNDATION

The project already contains the following functionality. Reuse it.

## Phase 2: Data normalization and validation

Existing modules include:

- currency.ts
- normalizeDates.ts
- normalizeFilings.ts
- validateFilings.ts
- filing.ts types
- useCompanyData hook

Completed capabilities:

- Convert rupees, lakhs, and crores into INR.
- Normalize ISO and DD/MM/YYYY dates.
- Preserve original filing records.
- Store normalization metadata.
- Detect identical and conflicting duplicate filings.
- Detect revised accounts.
- Select primary accounts.
- Identify conflicting financial values.
- Detect missing revenue and profit.
- Preserve missing values rather than replacing them with zero.
- Avoid interpolating missing financial years.
- Provide validation errors, warnings, and duplicate groups.

## Phase 4: Financial storytelling

Existing modules include:

- calculations.ts
- generateInsights.ts
- storytelling.ts
- MetricCard.tsx
- GrowthInsights.tsx
- AnomalyPanel.tsx
- StoryLayout.tsx

Completed capabilities:

- Revenue growth calculations
- Profit growth calculations
- Profit margin calculations
- Loss-making year detection
- Large financial change detection
- Data gap identification
- Peak revenue and profit identification
- Evidence-based insight generation
- Narrative headlines and summaries
- Anomaly and timeline analysis
- Responsive editorial storytelling layout

Current project status reported:

- 170 tests passing
- TypeScript: 0 errors
- Production build succeeds

Verify these claims against the actual repository before making changes.

---

# 3. REMAINING OBJECTIVE A: INTERACTIVE FINANCIAL EXPLORER

Build or complete a polished year-by-year financial explorer.

Requirements:

- Show annual revenue and profit.
- Use normalized primary accounts.
- Use Recharts.
- Provide responsive chart behavior.
- Show exact values in tooltips.
- Display financial year, revenue, profit, and profit margin.
- Support selection of a financial year.
- Show relevant filing details when a year is selected.
- Clearly highlight negative profit years.
- Show missing financial years as gaps, not zero-valued years.
- Identify revised accounts.
- Highlight suspicious financial movements.
- Provide a clear legend and units.
- Ensure chart axes do not visually hide negative profits or exaggerate financial trends.
- If revenue and profit scales make a combined chart unreadable, use a suitable alternative such as separate charts or carefully designed dual axes.

Create or reuse components such as:

- FinancialExplorer
- RevenueProfitChart
- FinancialYearSelector
- FinancialTooltip
- SelectedYearDetails

Do not hardcode financial values.

---

# 4. REMAINING OBJECTIVE B: FILING EVIDENCE EXPLORER

Create an interactive filing-level evidence viewer.

Requirements:

- Search filings by ID.
- Filter by filing type.
- Filter by financial year.
- Display filing date.
- Display filing status.
- Show whether a filing is primary, duplicate, revised, or conflicting.
- Expand a filing to view its original JSON.
- Show normalized values beside original values.
- Show normalization metadata.
- Show related validation warnings.
- Allow users to trace financial claims back to their source filings.

Use existing normalized filing types and validation results.

Create or reuse:

- FilingExplorer
- FilingSearch
- FilingFilters
- FilingDetailPanel
- OriginalRecordViewer
- NormalizationComparison

Make the experience responsive and accessible.

Do not introduce a new database.

---

# 5. REMAINING OBJECTIVE C: ANOMALY EXPLANATION AND AUDIT TRAIL

Upgrade the existing anomaly panel to clearly explain data quality issues.

Each anomaly must show:

- Type
- Severity
- Title
- Explanation
- Relevant filing ID
- Financial year, if applicable
- Original reported values
- Normalized values, where applicable
- Detection rule
- Action taken by the application
- Whether manual review is recommended

Include examples from the dataset:

- Duplicate S1081 filing
- Revised FY 2021-22 accounts
- Missing FY 2020-21 accounts
- Unusual reported revenue in FY 2023-24
- Loan filing-date chronology inconsistency

Important rules:

- Never silently correct financial values.
- Never invent missing financial figures.
- Never interpret a filing date as the underlying transaction date.
- Never treat missing accounts as zero.
- Never assume suspicious financial data is definitely incorrect.
- Preserve original records and explain the treatment of each anomaly.

Reuse the existing detection engine rather than implementing duplicate anomaly rules.

---

# 6. REMAINING OBJECTIVE D: ONE-MINUTE GUIDED FINANCIAL STORY

Create an engaging guided story experience.

The story should include:

1. Company incorporation and identity.
2. Initial reported financial performance.
3. Revenue growth and profitability changes.
4. Reported financial setbacks.
5. Recovery and subsequent performance.
6. Unusual financial data observations.
7. Latest reported performance.
8. Data quality, evidence, and limitations.

Requirements:

- Generate story content from the existing FinancialNarrative.
- Use concise editorial headlines.
- Show supporting financial figures.
- Show relevant financial years.
- Make important claims clickable.
- Clicking a claim should open the corresponding year or filing in the evidence explorer.
- Provide a "Read the 1-Minute Story" button.
- Use smooth scrolling or simple story navigation.
- Provide a clear return-to-overview action.
- Keep it usable on mobile.

Do not invent business strategy, economic conditions, company decisions, or reasons for financial changes.

The story should describe what the data shows, not speculate about why it happened.

---

# 7. REMAINING OBJECTIVE E: FINANCIAL NARRATIVE CORRECTNESS

Audit the existing calculations and generated narrative.

Requirements:

- Verify revenue growth formula.
- Verify profit growth formula.
- Verify profit margin formula.
- Verify loss-to-profit and profit-to-loss transitions.
- Verify peak revenue and peak profit.
- Verify missing financial year handling.
- Verify the primary filing selection.
- Verify the reporting period and number of available financial years.
- Verify all narrative headlines and summaries.
- Ensure all claims can be traced to actual normalized values.

Pay special attention to large percentage changes involving negative or near-zero baselines.

A mathematically computed percentage can be misleading in these cases.

Do not describe unusual percentage changes as ordinary business growth without context.

Do not silently suppress negative financial values.

Add narrative correctness tests for the actual supplied dataset.

---

# 8. REMAINING OBJECTIVE F: FINAL RESPONSIVE DESIGN AND ACCESSIBILITY

Polish the existing UI without unnecessarily redesigning completed components.

Target screen sizes:

- Mobile: 375px
- Large mobile: 430px
- Tablet: 768px
- Laptop: 1366px
- Desktop: 1920px

Requirements:

- No horizontal overflow.
- Charts resize correctly.
- Cards stack appropriately.
- Timeline remains readable.
- Tables or filing details work on mobile.
- Buttons are touch-friendly.
- Expandable panels are accessible.
- Color contrast is sufficient.
- Negative values are distinguishable without relying only on color.
- Loading, error, and empty states are handled.
- Semantic HTML and keyboard navigation are supported.

Preserve the premium editorial aesthetic:

- Clean typography
- Restrained color palette
- Clear visual hierarchy
- Professional spacing
- Financial report/story feel rather than a generic admin dashboard

---

# 9. REMAINING OBJECTIVE G: TESTING

Extend the existing test suite.

Add tests for:

- Financial explorer data preparation
- Financial year selection
- Missing years in chart data
- Negative profit visualization data
- Filing search and filtering
- Primary, duplicate, and revised filing statuses
- Original versus normalized record display
- Anomaly explanation data
- Story-to-filing traceability
- Narrative correctness against the supplied JSON
- Responsive UI behavior where practical
- Empty, loading, and error states

Do not remove existing tests.

Do not modify tests simply to make them pass if the implementation is incorrect.

Use the existing testing framework and conventions.

---

# 10. REMAINING OBJECTIVE H: FINAL DEPLOYMENT AND SUBMISSION

Prepare the application for a final challenge submission.

Requirements:

- Successful TypeScript compilation.
- Successful production build.
- All existing and new tests passing.
- No broken data loading.
- No console errors.
- No hardcoded financial figures in production components.
- No unsupported claims in the narrative.
- Responsive mobile and laptop behavior.
- Clear README.
- Project overview.
- Features and architecture.
- Data normalization approach.
- Anomaly detection approach.
- Testing instructions.
- Local setup instructions.
- Deployment instructions.
- Screenshots or demo guidance.

Use the current project's deployment setup if one already exists.

If not deployed, prepare for a straightforward Vercel or Netlify static deployment.

Do not add paid services, backend APIs, authentication, or AI subscriptions.

---

# 11. IMPLEMENTATION RULES

Follow these rules strictly:

1. Inspect before modifying.
2. Preserve completed working features.
3. Reuse existing types and modules.
4. Do not duplicate calculations or validation logic.
5. Do not hardcode dataset values.
6. Do not invent company facts.
7. Do not silently correct suspicious values.
8. Do not treat missing data as zero.
9. Keep the app lightweight and suitable for a 3-day challenge.
10. Prioritize features by challenge impact.
11. Avoid overengineering.
12. Make changes in small, logical stages.
13. Run tests after meaningful changes.
14. Fix regressions immediately.
15. Use clear TypeScript types.
16. Ensure all components are responsive.
17. Avoid unnecessary dependencies.
18. Do not stop at a plan or scaffold; implement the features.

---

# 12. EXECUTION ORDER

Work in this order:

Phase A: Inspect existing project and identify gaps.

Phase B: Verify financial calculations and narrative correctness.

Phase C: Complete the interactive Financial Explorer.

Phase D: Complete the Filing Evidence Explorer.

Phase E: Complete the Anomaly Explanation and Audit Trail UI.

Phase F: Complete the One-Minute Guided Story.

Phase G: Polish responsive design and accessibility.

Phase H: Add tests, run full validation, and prepare deployment.

After each phase:
- Summarize files changed.
- Explain what was implemented.
- Report tests run and results.
- Identify remaining incomplete objectives.
- Continue to the next phase without waiting for approval unless blocked by an important decision.

---

# 13. FINAL ACCEPTANCE CRITERIA

The project is complete only when a user can:

1. Understand the company's financial story in approximately one minute.
2. Explore revenue and profit year by year.
3. See negative profit and missing periods correctly.
4. Click a financial claim and inspect supporting evidence.
5. Search and filter company filings.
6. Inspect original and normalized financial data.
7. Understand detected anomalies and how the app handled them.
8. View the application comfortably on mobile and laptop.
9. Trust that the narrative is based on the actual filing dataset.
10. Run the application successfully from a production build.

Start by inspecting the existing repository and identifying what remains. Then implement the remaining objectives in the execution order.

Do not rebuild the completed Phase 2 or Phase 4 work. Focus on finishing, integrating, validating, and polishing the challenge product.

**How to use it\:** Paste the prompt into your coding assistant while your project repository is open in VS Code. Let it inspect the project first, then implement phase by phase.

My advice: **don't ask the AI to modify every file in one giant pass.** This prompt gives it the full target, but have it implement and test one phase at a time so you can catch regressions and preserve your already-working 170 tests.

## Prompt:
12/27/2026, 9:18:43 PM

as its build till phase four tell me what its have

## Response:
12/27/2026, 9:18:46 PM · gpt-6

# Your Project So Far - Completed Through Phase 4

You've built a **financial storytelling web application** that transforms a company's raw financial filings into normalized, validated financial data and an evidence-based narrative.

## 1\. What your application currently has

[![AI Agents for Finance: Top Use Cases, Tool Comparison, and SOX-Safe Controls](https://images.openai.com/static-rsc-4/jgpzPiUw-ZSIG7e_dAsbdjXMyQOnG6TH2nN4hQFr4sCpZ4cTjCGydWhxvNrDlWt-FGGcNIwqK9PtCBjGxP2xSvYc_MziYyuAd-FUv1anO2zwVtvnFZ51f_URJC-kFAJmFl1Hwc6NGj1XmDGrazEWsEndczJ50ftMknj0plut7ic4WNojORpnf9cbThqZXudb?purpose=fullsize)](https://ticnote.com/en/blog/ai-agent-for-finance)

**Phase 2 - Data Normalization &amp; Validation**

(Complete)

Converts mixed units and dates, detects duplicate and revised filings, identifies conflicts, preserves original records, and handles missing data safely.

---

[![Financial Statement Analysis Pricing, Cost & Reviews - Capterra Ireland 2026](https://images.openai.com/static-rsc-4/dfDZhyyZSiqJpSy4aGdUb6iNfb6CvY2jSDIGDd8blQXcNjWAzaMgqJTARPZNdhTuBe6IeSpaFb0fDjxwN_b5QdffYfJthBoZkVUJ22FdE5DsaZs1i5_DHWMsYOqPLLSeUkaA1r_vl10YTkf01bn6m59V8cpvHM3OEEChncrn4U74Rm7GBk_Y4MwDk78XO-Eu?purpose=fullsize)](https://www.capterra.ie/software/153842/financial-statement-analysis)

**Phase 3 - Financial Calculations &amp; Integration**

(Complete)

Connects normalized data to the React application and calculates revenue growth, profit margins, loss years, financial peaks, and data gaps.

---

[![Claude Skills for CFOs, one setup. Consistent dashboards. Forever](https://images.openai.com/static-rsc-4/W8y3iyzLanA1ByJcJDKHlX0i2jRIhW86ppZWFFwHyITehlSHvLhwoILNEodG5VrxmVkzVKUsdBLmiSh6X9F2l9rfBxCJGK-_SEBqWr-GvcAtC8dRA0I66OkM5IPy8xA2i-yOM0sHC2fr0Ok-XzufuMojcKrYbW_LjZpR40XrDpm46xMaJ_mx_I8EYORI39gk?purpose=fullsize)](https://cfooffice.io/p/build-cfo-claude-ai-skills-f5e)

**Phase 4 - Financial Storytelling UI**

(Complete)

Generates a company headline, financial summary, key metrics, insights, anomaly observations, reporting timeline, evidence information, and disclaimer in a responsive editorial layout.

## 2\. Your current architecture

**Raw Company Filings JSON**

Original source records

**Normalization &amp; Validation**

Units, dates, duplicates, revisions, warnings

**Financial Calculations &amp; Insight Engine**

Growth, margins, losses, anomalies, narrative

**Storytelling UI**

Metric cards, insights, anomaly panel, story layout

## 3\. What the application can currently tell users

Based on your Phase 4 implementation report\:

- Company name and financial story headline
- Reporting period and available financial years
- Peak reported revenue and highest profit
- Average profit margin
- Loss-making periods
- Revenue and profitability trends
- Large financial changes
- Loss-to-profit and profit-to-loss transitions
- Missing data periods
- Detected filing anomalies
- Data normalization methodology
- Evidence and report limitations

## 4\. What it does NOT necessarily have yet

These are the next features to verify or implement\:

| Feature | Status |
|--------|--------|
| Interactive year-by-year financial chart | Not confirmed |
| Click a year to inspect financial filings | Not confirmed |
| Searchable filing explorer | Not confirmed |
| Original vs normalized filing comparison UI | Not confirmed |
| Detailed anomaly audit trail | Not confirmed |
| Guided one-minute story navigation | Not confirmed |
| Click narrative claim to view evidence | Not confirmed |
| Final live deployment | Not confirmed |

## 5\. Current achievement

**Data engineering foundation**

Normalization, validation, and data preservation

(Complete)

**Financial intelligence**

Calculations and evidence-based narrative generation

(Complete)

**Storytelling interface**

Editorial layout and financial insight components

(Complete)

**Interactive evidence exploration**

Filing-level traceability and guided exploration

(Next)

**In simple terms\:** Your project already processes the financial data intelligently and presents a generated story. The next step is to let users interact with that story, explore the financial years, and verify the claims against original filings.

If you'd like, I can also create a **Phase 1-4 feature checklist you can use to compare your actual application against the challenge requirements.**

## Prompt:
12/27/2026, 9:19:35 PM

okay give one simple comprehensive prompt for final phase

## Response:
12/27/2026, 9:19:36 PM · gpt-6

Here’s a **single comprehensive but simple prompt for Phase 5 (Final Phase)**\. Paste it into your AI coding assistant in VS Code.

**document: **

# Phase 5: Final Integration, Financial Explorer, Evidence Audit & Deployment Readiness

You are working on my existing React + TypeScript + Vite + Tailwind + Recharts financial storytelling application for **Tarangini Packaging Private Limited**, a fictional company whose filings data is provided in JSON.

Phases 2-4 are already completed. The application has data normalization, validation, financial calculations, narrative generation, anomaly detection, a responsive storytelling UI, and approximately 170 passing tests.

## Your Task

Complete the final phase by upgrading the existing application into a polished, interactive, evidence-based financial storytelling experience suitable for a 3-day challenge submission.

**Important:** Inspect the existing project structure and code first. Reuse existing components, types, hooks, calculations, validation logic, and narrative generation. Do not rewrite working modules or unnecessarily change the architecture.

### 1. Interactive Financial Explorer
- Add a responsive year-by-year revenue and profit chart using Recharts.
- Display revenue and profit clearly, including negative profits.
- Show exact financial values and filing year in tooltips.
- Preserve missing years as gaps instead of treating them as zero.
- Visually identify revised filings and anomalous financial periods.
- Allow users to select a year and inspect its financial details.
- Use normalized data from the existing data pipeline, never hardcode financial values.

### 2. Filing Evidence Explorer
Create an interface where users can:
- Browse and search filings by filing ID.
- Filter filings by financial year and filing type.
- View original filing data alongside normalized financial values.
- Inspect filing metadata, validation status, and warnings.
- Identify primary, duplicate, original, and revised filings.
- Understand why a particular filing was selected as the primary account.
- Trace financial figures and generated narrative claims back to supporting filings.

### 3. Anomaly Audit Trail
Create a clear anomaly section that explains:
- What issue was detected.
- Why it was flagged.
- Which filing or financial year is affected.
- What original values were reported.
- What handling decision was made.
- Whether the issue was preserved, flagged, or resolved using existing validation rules.

Ensure the interface clearly explains these known dataset issues:
- Duplicate filing S1081.
- Revised FY 2021-22 filing S1171 versus original S1166.
- Missing FY 2020-21 accounts.
- Unusually low FY 2023-24 reported revenue.
- Loan repayment filing chronology appearing earlier than loan registration filing chronology.

Do not invent explanations for anomalies or silently correct the underlying data.

### 4. One-Minute Financial Story
Add a simple button or section called **“Read the 1-Minute Story”** that presents the company's financial journey in a concise sequence:
- Early company performance.
- Initial growth and profitability.
- Financial setback.
- Recovery and later growth.
- Unusual reported figures and missing data.
- Latest reported performance.

Use existing narrative generation wherever possible. Keep the story factual, compelling, and easy to understand for a non-financial audience.

Allow important story claims to link to the corresponding chart year or filing evidence.

### 5. Financial Accuracy and Data Integrity
Audit existing financial calculations and generated insights against the actual dataset.

Ensure:
- Currency conversions are correct.
- Revenue growth and profit changes use appropriate comparison periods.
- Missing financial years are never interpolated.
- Missing values are never replaced with zero.
- Negative profits remain negative.
- Revised filings are handled consistently.
- Original filing data remains available.
- Unusual values are flagged rather than changed.
- No business causes, explanations, or financial claims are fabricated.
- Percentages with negative or near-zero baselines are not presented misleadingly.

Add or update tests for any discovered issues.

### 6. Responsive Design and Final Polish
Ensure the app works smoothly on:
- Mobile screens around 375px and 430px.
- Tablets around 768px.
- Laptop screens around 1366px.
- Desktop screens around 1920px.

Improve readability, navigation, loading/error states, chart usability, keyboard accessibility, and visual consistency. Keep the existing editorial storytelling design.

### 7. Final Verification and Deployment Readiness
- Run the complete existing test suite.
- Fix regressions and new errors.
- Run TypeScript checks and production build.
- Verify the application loads and renders the dataset correctly.
- Remove dead code and unnecessary dependencies only if safe.
- Update README with project overview, features, architecture, data integrity approach, setup instructions, and deployment steps.
- Prepare the app for static deployment on Vercel or Netlify.
- Do not add paid APIs, AI subscriptions, backend services, authentication, or databases unless absolutely necessary.

## Strict Rules
- Work in small, logical steps.
- Preserve existing functionality.
- Do not replace the current architecture.
- Do not hardcode dataset values into components.
- Do not invent financial facts or silently fix suspicious data.
- Do not claim tests or builds pass unless you actually run them.
- If an existing implementation already satisfies a requirement, reuse it rather than duplicating it.

**Final Goal:** Deliver a responsive, interactive financial storytelling web app where users can understand the company's financial journey in one minute, explore financial performance year by year, and verify every important claim against the original filing evidence.

After implementation, provide a concise report listing completed features, changed files, test results, build status, known limitations, and remaining deployment steps.

**Tip\:** Ask the coding assistant to implement the phase fully, not just generate a plan. If it hits context limits, tell it to continue from the existing code and checklist without restarting or rewriting completed work.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)