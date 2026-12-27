import { Calendar, FileText, AlertCircle } from 'lucide-react';
import type { NormalizedFiling } from '../types/filing';
import type { FinancialNarrative } from '../types/storytelling';
import { GrowthInsights } from './GrowthInsights';
import { AnomalyPanel } from './AnomalyPanel';
import { MetricCard } from './MetricCard';
import { formatINR, formatPercentage } from '../utils';

interface StoryLayoutProps {
  company?: string;
  narrative: FinancialNarrative;
  filings: NormalizedFiling[];
}

export function StoryLayout({ narrative, filings }: StoryLayoutProps) {
  return (
    <div className="bg-page">
      <article className="space-y-8">
        {/* Headline Section */}
        <section className="bg-card border border-border rounded-card shadow-card p-8">
          <h2 className="text-3xl font-bold text-text-primary mb-4">{narrative.headline}</h2>
          <p className="text-lg text-text-secondary leading-relaxed">{narrative.summary}</p>
        </section>

        {/* Key Figures */}
        <section>
          <h3 className="text-2xl font-bold text-text-primary mb-6">Key Figures</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {narrative.keyFigures.highestRevenue.year !== 'N/A' && (
              <MetricCard
                title="Peak Revenue"
                value={formatINR(narrative.keyFigures.highestRevenue.value)}
                description={`Recorded in ${narrative.keyFigures.highestRevenue.year}`}
                emphasis="positive"
              />
            )}
            {narrative.keyFigures.highestProfit.year !== 'N/A' && narrative.keyFigures.highestProfit.value > 0 && (
              <MetricCard
                title="Highest Profit"
                value={formatINR(narrative.keyFigures.highestProfit.value)}
                description={`Achieved in ${narrative.keyFigures.highestProfit.year}`}
                emphasis="positive"
              />
            )}
            <MetricCard
              title="Average Profit Margin"
              value={formatPercentage(narrative.keyFigures.averageMargin)}
              emphasis={narrative.keyFigures.averageMargin > 0 ? 'positive' : 'negative'}
            />
            {narrative.keyFigures.hasLosses && (
              <MetricCard
                title="Loss-Making Periods Detected"
                value="Yes"
                emphasis="warning"
                description="Company reported losses in some years"
              />
            )}
          </div>
        </section>

        {/* Financial Insights */}
        {narrative.keyInsights.length > 0 && <GrowthInsights insights={narrative.keyInsights} />}

        {/* Anomalies */}
        <section>
          <AnomalyPanel anomalies={narrative.anomalies} />
        </section>

        {/* Reporting Period */}
        <section className="bg-card border border-border rounded-card shadow-card p-8">
          <h3 className="text-xl font-bold text-text-primary mb-8 flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary-600" />
            Reporting Period
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Start Year</p>
              <p className="text-2xl font-bold text-text-primary">{narrative.timeline.start}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Start Year</p>
              <p className="text-2xl font-bold text-text-primary">{narrative.timeline.start}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">End Year</p>
              <p className="text-2xl font-bold text-text-primary">{narrative.timeline.end}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Total Financial Years</p>
              <p className="text-2xl font-bold text-text-primary">{narrative.timeline.totalReportingYears}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Years with Data</p>
              <p className="text-2xl font-bold text-text-primary">{narrative.timeline.yearsWithData}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Years Missing</p>
              <p className={`text-2xl font-bold ${narrative.timeline.yearsWithMissingData > 0 ? 'text-warning-600' : 'text-text-primary'}`}>
                {narrative.timeline.yearsWithMissingData}
              </p>
            </div>
            {narrative.timeline.missingYears.length > 0 && (
              <div className="text-center">
                <p className="text-sm text-text-secondary mb-2">Missing Financial Years</p>
                <p className="text-sm font-semibold text-warning-600">{narrative.timeline.missingYears.join(', ')}</p>
              </div>
            )}
          </div>
        </section>

        {/* Evidence Section */}
        <section className="bg-primary-50 border border-border rounded-card p-8">
          <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-600" />
            Filings Reviewed
          </h3>

          <p className="text-text-secondary mb-6">
            This financial story is derived from {filings.length} distinct filing records from the company's public records.
            All figures represent data from primary Accounts filings (normalized to INR). Missing data is never assumed or filled with
            zero values.
          </p>

          <div className="space-y-3">
            <div className="text-text-secondary flex items-center gap-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0"></div>
              <span>Original filing data preserved for complete audit trail</span>
            </div>
            <div className="text-text-secondary flex items-center gap-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0"></div>
              <span>Financial amounts converted to Indian Rupees (INR)</span>
            </div>
            <div className="text-text-secondary flex items-center gap-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0"></div>
              <span>Duplicate and revised filings detected and handled appropriately</span>
            </div>
            <div className="text-text-secondary flex items-center gap-3">
              <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0"></div>
              <span>Data gaps and anomalies identified and reported</span>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="bg-warning-50 border border-border rounded-card p-8">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-warning-600 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-text-primary mb-2">About This Report</h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                This financial story is generated from normalized, validated filing data. It presents factual information from company records,
                with all calculations based on data from official filings. No data has been interpolated, estimated, or adjusted beyond the
                normalization required for consistency. Missing years and anomalies are explicitly noted.
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
