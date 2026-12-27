import { AlertTriangle, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import type { FinancialAnomaly } from '../types/storytelling';
import { formatPercentage } from '../utils';

interface AnomalyPanelProps {
  anomalies: FinancialAnomaly[];
}

export function AnomalyPanel({ anomalies }: AnomalyPanelProps) {
  if (anomalies.length === 0) {
    return null;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'large_growth':
        return TrendingUp;
      case 'large_decline':
        return TrendingDown;
      case 'gap_in_years':
        return AlertCircle;
      default:
        return AlertTriangle;
    }
  };

  const getSeverity = (type: string) => {
    return type === 'gap_in_years' ? 'info' : 'warning';
  };

  return (
    <section>
      <h3 className="text-2xl font-bold text-text-primary mb-6">Data Observations</h3>

      <div className="space-y-4">
        {anomalies.map((anomaly, idx) => {
          const Icon = getIcon(anomaly.type);
          const severity = getSeverity(anomaly.type);
          const bgColor = severity === 'warning' ? 'bg-warning-50 border-border' : 'bg-primary-50 border-border';
          const textColor = severity === 'warning' ? 'text-warning-600' : 'text-primary-600';

          return (
            <div key={idx} className={`border rounded-card p-4 ${bgColor} shadow-card`}>
              <div className="flex gap-3">
                <Icon className={`w-5 h-5 ${textColor} flex-shrink-0 mt-0.5`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary break-words">{anomaly.description}</p>
                  {anomaly.magnitude !== undefined && anomaly.magnitude > 0 && (
                    <p className="text-xs text-text-secondary mt-1">
                      Magnitude: {formatPercentage(anomaly.magnitude)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-text-secondary mt-6 italic">
        These observations highlight significant changes or gaps in reported financial data. Each item is based on actual
        filing records and does not represent speculation about underlying business conditions.
      </p>
    </section>
  );
}
