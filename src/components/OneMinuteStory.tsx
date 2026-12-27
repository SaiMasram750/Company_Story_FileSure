import { useState } from 'react';
import { X, Play } from 'lucide-react';
import type { FinancialNarrative } from '../types/storytelling';

interface OneMinuteStoryProps {
  narrative: FinancialNarrative;
  company: string;
}

export function OneMinuteStory({ narrative, company }: OneMinuteStoryProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-button transition-colors shadow-card"
      >
        <Play className="w-5 h-5" />
        One-Minute Story
      </button>
    );
  }

  // Build the one-minute narrative
  const getStoryText = () => {
    const { keyFigures, keyInsights } = narrative;
    const startYear = narrative.timeline.start;
    const endYear = narrative.timeline.end;
    const yearsActive = narrative.timeline.yearsWithData;

    // Extract the most compelling insights
    const positiveInsight = keyInsights.find(i => i.emphasis === 'positive');
    const noteworthy = keyInsights.find(i => i.emphasis === 'warning' || i.emphasis === 'negative');

    let story = `${company} has been operating since ${startYear}, with recorded financial data spanning ${yearsActive} years through ${endYear}.\n\n`;

    story += `The company achieved its highest revenue of ${new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(keyFigures.highestRevenue.value)} in ${keyFigures.highestRevenue.year}. `;

    story += `Peak profitability reached ${new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(keyFigures.highestProfit.value)} in ${keyFigures.highestProfit.year}. `;

    if (keyFigures.hasLosses) {
      story += 'The company has reported losses in some years, reflecting challenges during certain periods. ';
    }

    if (positiveInsight) {
      story += `Notable strength: ${positiveInsight.description} `;
    }

    if (noteworthy) {
      story += `Key observation: ${noteworthy.description} `;
    }

    story += `\n\nOver this period, the company's average profit margin stood at ${keyFigures.averageMargin.toFixed(1)}%, reflecting the efficiency of its operations. `;

    story += `The financial record shows ${narrative.gapsInData.length > 0 ? `${narrative.gapsInData.length} year(s) with missing data,` : 'consistent year-on-year reporting,'} and the data is preserved from official filing records.`;

    return story;
  };

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50"
        onClick={() => setIsOpen(false)}
      >
        {/* Modal Content */}
        <div
          className="bg-card rounded-card shadow-card max-w-2xl w-full max-h-[90vh] flex flex-col border border-border"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-8 border-b border-border">
            <div className="flex items-center gap-3">
              <Play className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-text-primary">One-Minute Story</h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-page rounded-button transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-8">
            {/* Company headline */}
            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-2xl font-bold text-text-primary mb-2">{narrative.headline}</p>
              <p className="text-text-secondary">{narrative.summary}</p>
            </div>

            {/* Story text */}
            <div className="space-y-6">
              <div className="bg-primary-50 rounded-card p-6 border border-border">
                <p className="text-text-primary leading-relaxed whitespace-pre-wrap">{getStoryText()}</p>
              </div>

              {/* Key figures callout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-success-50 rounded-card p-4 border border-border">
                  <p className="text-xs uppercase font-semibold text-success-600 mb-2">Peak Revenue</p>
                  <p className="text-lg font-bold text-text-primary">
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(narrative.keyFigures.highestRevenue.value)}
                  </p>
                  <p className="text-xs text-text-secondary mt-1">in {narrative.keyFigures.highestRevenue.year}</p>
                </div>

                <div className="bg-primary-50 rounded-card p-4 border border-border">
                  <p className="text-xs uppercase font-semibold text-primary-600 mb-2">Peak Profit</p>
                  <p className={`text-lg font-bold ${narrative.keyFigures.highestProfit.value >= 0 ? 'text-text-primary' : 'text-critical-600'}`}>
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    }).format(narrative.keyFigures.highestProfit.value)}
                  </p>
                  <p className="text-xs text-text-secondary mt-1">in {narrative.keyFigures.highestProfit.year}</p>
                </div>
              </div>

              {/* Anomalies note */}
              {narrative.anomalies.length > 0 && (
                <div className="bg-warning-50 rounded-card p-4 border border-border">
                  <p className="text-xs uppercase font-semibold text-warning-600 mb-2">Data Observations</p>
                  <p className="text-sm text-text-primary">
                    {narrative.anomalies.length} data anomal{narrative.anomalies.length === 1 ? 'y was' : 'ies were'} detected and noted in the records. See
                    the Anomaly Audit Trail for detailed analysis.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center p-8 border-t border-border bg-page">
            <p className="text-xs text-text-secondary">
              All figures sourced from official filing records. No data has been fabricated or adjusted.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-border hover:bg-border text-text-primary font-semibold rounded-button transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
