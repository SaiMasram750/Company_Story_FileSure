import { TrendingUp, TrendingDown, AlertCircle, CheckCircle } from 'lucide-react';
import type { FinancialInsight } from '../types/storytelling';
import { formatINR, formatPercentage } from '../utils';

interface GrowthInsightsProps {
  insights: FinancialInsight[];
}

export function GrowthInsights({ insights }: GrowthInsightsProps) {
  if (insights.length === 0) {
    return null;
  }

  const getIcon = (insight: FinancialInsight) => {
    if (insight.emphasis === 'positive') return CheckCircle;
    if (insight.emphasis === 'warning') return AlertCircle;
    if (insight.metric === 'growth') return insight.value && insight.value > 0 ? TrendingUp : TrendingDown;
    return AlertCircle;
  };

  return (
    <section>
      <h3 className="text-2xl font-bold text-text-primary mb-6">Financial Insights</h3>

      <div className="space-y-3">
        {insights.map((insight, idx) => {
          const Icon = getIcon(insight);
          const bgColor =
            insight.emphasis === 'positive'
              ? 'bg-success-50'
              : insight.emphasis === 'warning'
                ? 'bg-warning-50'
                : insight.emphasis === 'negative'
                  ? 'bg-critical-50'
                  : 'bg-primary-50';

          const iconColor =
            insight.emphasis === 'positive'
              ? 'text-success-600'
              : insight.emphasis === 'warning'
                ? 'text-warning-600'
                : insight.emphasis === 'negative'
                  ? 'text-critical-600'
                  : 'text-primary-600';

          return (
            <div key={idx} className={`border border-border rounded-card p-4 shadow-card ${bgColor}`}>
              <div className="flex gap-3">
                <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary text-sm mb-1">{insight.title}</h4>
                  <p className="text-sm text-text-secondary">{insight.description}</p>
                  {insight.value !== undefined && (
                    <p className="text-xs text-text-secondary mt-2 font-medium">
                      {typeof insight.value === 'number'
                        ? insight.unit === 'INR'
                          ? formatINR(insight.value)
                          : insight.unit === '%'
                            ? formatPercentage(insight.value)
                            : `${insight.value}`
                        : insight.value}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
