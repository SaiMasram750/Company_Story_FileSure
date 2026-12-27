import { AlertTriangle, AlertCircle, FileText } from 'lucide-react';
import type { NormalizedFiling } from '../types/filing';
import { formatINR } from '../utils';

interface AnomalyAuditTrailProps {
  filings: NormalizedFiling[];
}

interface AnomalyDetail {
  id: string;
  title: string;
  severity: 'critical' | 'warning' | 'info';
  description: string;
  filingReferences: Array<{
    id: string;
    year?: string;
    filed: string;
  }>;
  dataPoints: Array<{
    label: string;
    value: string;
  }>;
  handlingDecision: string;
  impact: string;
}

export function AnomalyAuditTrail({ filings }: AnomalyAuditTrailProps) {
  // Build anomaly details from dataset
  const anomalies: AnomalyDetail[] = [];

  // 1. S1081 Duplicate - Identical ID and content
  const s1081Files = filings.filter(f => f.id === 'S1081');
  if (s1081Files.length > 1) {
    anomalies.push({
      id: 'S1081_DUPLICATE',
      title: 'Duplicate Filing: S1081 (2018-19 Accounts)',
      severity: 'critical',
      description:
        'Two filings with identical ID (S1081) and identical financial content were submitted for financial year 2018-19. This is a data integrity issue in the source registry.',
      filingReferences: s1081Files.map(f => ({
        id: f.id,
        year: f.financial_year || undefined,
        filed: f.filed,
      })),
      dataPoints: [
        { label: 'Revenue (both)', value: formatINR(s1081Files[0].revenue || 0) },
        { label: 'Profit (both)', value: formatINR(s1081Files[0].profit || 0) },
        { label: 'Filing dates', value: s1081Files.map(f => f.filed).join(', ') },
      ],
      handlingDecision: 'The filing submitted first is retained as primary. The second duplicate is flagged but preserved.',
      impact: 'No impact on financial calculations; the duplicate was detected and filtered during primary filing selection.',
    });
  }

  // 2. S1171 Revised vs S1166 - Revised accounts flagged
  const s1166 = filings.find(f => f.id === 'S1166');
  const s1171 = filings.find(f => f.id === 'S1171');
  if (s1166 && s1171 && s1166.financial_year === s1171.financial_year) {
    anomalies.push({
      id: 'S1171_REVISED',
      title: 'Revised Accounts: S1171 (FY 2021-22)',
      severity: 'warning',
      description:
        'Filing S1171 is a revised submission for the same financial year (2021-22) as S1166. The original accounts (S1166) reported different figures than the revised accounts (S1171).',
      filingReferences: [
        {
          id: s1166.id,
          year: s1166.financial_year || undefined,
          filed: s1166.filed,
        },
        {
          id: s1171.id,
          year: s1171.financial_year || undefined,
          filed: s1171.filed,
        },
      ],
      dataPoints: [
        { label: 'Original (S1166) Revenue', value: formatINR(s1166.revenue || 0) },
        { label: 'Original (S1166) Profit', value: formatINR(s1166.profit || 0) },
        { label: 'Revised (S1171) Revenue', value: formatINR(s1171.revenue || 0) },
        { label: 'Revised (S1171) Profit', value: formatINR(s1171.profit || 0) },
        { label: 'Revenue change', value: formatINR((s1171.revenue || 0) - (s1166.revenue || 0)) },
        { label: 'Profit change', value: formatINR((s1171.profit || 0) - (s1166.profit || 0)) },
      ],
      handlingDecision: 'The revised accounts (S1171) are marked as primary for FY 2021-22. Original accounts are preserved for audit trail.',
      impact: 'Financial metrics for FY 2021-22 use revised figures. The revision indicates corrections made after the initial filing.',
    });
  }

  // 3. Missing FY 2020-21 Accounts
  const allYears = new Set<string>();
  filings.forEach(f => {
    if (f.financial_year) allYears.add(f.financial_year);
  });
  const hasGap202021 = !allYears.has('2020-21');
  if (hasGap202021) {
    anomalies.push({
      id: 'MISSING_FY2020_21',
      title: 'Missing Financial Year: 2020-21',
      severity: 'info',
      description:
        'No account filings are available for financial year 2020-21. Data is available for FY 2019-20 and FY 2021-22, but the year in between is absent from the registry.',
      filingReferences: [],
      dataPoints: [
        { label: 'Previous year (2019-20)', value: 'Available' },
        { label: 'Missing year', value: '2020-21' },
        { label: 'Next year (2021-22)', value: 'Available' },
        { label: 'Gap duration', value: '1 financial year' },
      ],
      handlingDecision: 'The missing year is noted as a gap in reported data. No data is fabricated or interpolated.',
      impact: 'Year-on-year growth calculations skip the missing year. Charts show a gap. This is reflected in dashboard visualizations.',
    });
  }

  // 4. Unusually low FY 2023-24 Revenue (sharp decline)
  const fy202324 = filings.find(f => f.financial_year === '2023-24' && f.form === 'Accounts');
  const fy202223 = filings.find(f => f.financial_year === '2022-23' && f.form === 'Accounts');
  if (fy202324 && fy202223) {
    const rev202223 = fy202223.revenue || 0;
    const rev202324 = fy202324.revenue || 0;
    const decline = ((rev202324 - rev202223) / rev202223) * 100;
    if (decline < -50) {
      anomalies.push({
        id: 'FY202324_LOW_REVENUE',
        title: 'Sharp Revenue Decline: FY 2023-24',
        severity: 'warning',
        description:
          'Financial year 2023-24 shows a dramatic decline in revenue compared to the prior year. This may reflect a business challenge, unit conversion anomaly, or reporting change.',
        filingReferences: [
          {
            id: fy202223.id,
            year: fy202223.financial_year || undefined,
            filed: fy202223.filed,
          },
          {
            id: fy202324.id,
            year: fy202324.financial_year || undefined,
            filed: fy202324.filed,
          },
        ],
        dataPoints: [
          { label: 'FY 2022-23 Revenue', value: formatINR(rev202223) },
          { label: 'FY 2023-24 Revenue', value: formatINR(rev202324) },
          { label: 'Decline', value: `${decline.toFixed(1)}%` },
          { label: 'Absolute decline', value: formatINR(rev202324 - rev202223) },
        ],
        handlingDecision: 'The reported value is retained as filed. No adjustments are made. The decline may warrant business inquiry.',
        impact: 'Year-on-year growth for 2023-24 appears negative. This is flagged in anomaly dashboards but not corrected.',
      });
    }
  }

  // 5. Loan Chronology Anomaly - S1190 filed before S1102
  const s1102 = filings.find(f => f.id === 'S1102'); // Loan registered
  const s1190 = filings.find(f => f.id === 'S1190'); // Loan repaid
  if (s1102 && s1190) {
    const date1102 = new Date(s1102.filed).getTime();
    const date1190 = new Date(s1190.filed).getTime();
    if (date1190 < date1102) {
      anomalies.push({
        id: 'LOAN_CHRONOLOGY',
        title: 'Loan Chronology Anomaly: Repayment Before Registration',
        severity: 'critical',
        description:
          'Filing S1190 (loan repaid) has an earlier date than filing S1102 (loan registered). This indicates either a data entry error or a filing date anomaly, as a loan cannot be repaid before it is registered.',
        filingReferences: [
          {
            id: s1190.id,
            filed: s1190.filed,
          },
          {
            id: s1102.id,
            filed: s1102.filed,
          },
        ],
        dataPoints: [
          { label: 'Loan Repaid (S1190) Filed', value: s1190.filed },
          { label: 'Loan Registered (S1102) Filed', value: s1102.filed },
          { label: 'Chronological issue', value: 'Repayment appears before registration' },
        ],
        handlingDecision: 'Both filings are preserved as originally recorded. The chronological issue is flagged but not corrected, as corrections require clarification from the source.',
        impact: 'No direct impact on financial metrics. This is a data quality flag for record verification.',
      });
    }
  }

  const getIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return AlertTriangle;
      case 'warning':
        return AlertCircle;
      default:
        return FileText;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return { bg: 'bg-critical-50', border: 'border-border', textBg: 'bg-card', text: 'text-critical-600', badge: 'bg-critical-50 text-critical-600' };
      case 'warning':
        return { bg: 'bg-warning-50', border: 'border-border', textBg: 'bg-card', text: 'text-warning-600', badge: 'bg-warning-50 text-warning-600' };
      default:
        return { bg: 'bg-primary-50', border: 'border-border', textBg: 'bg-card', text: 'text-primary-600', badge: 'bg-primary-50 text-primary-600' };
    }
  };

  if (anomalies.length === 0) {
    return (
      <div className="bg-success-50 border border-border rounded-card p-6">
        <p className="text-success-600">No data anomalies detected in the filing records.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Anomaly Audit Trail</h2>
        <p className="text-text-secondary text-sm mb-6">
          Detailed findings of data issues detected in the filing registry. Each anomaly is documented with its source filings, impact on calculations, and
          handling approach.
        </p>

        <div className="space-y-4">
          {anomalies.map(anomaly => {
            const Icon = getIcon(anomaly.severity);
            const colors = getSeverityColor(anomaly.severity);

            return (
              <div key={anomaly.id} className={`border rounded-card p-6 shadow-card ${colors.bg} ${colors.border}`}>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <Icon className={`w-6 h-6 ${colors.text} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className={`text-lg font-bold ${colors.text}`}>{anomaly.title}</h3>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-button ${colors.badge}`}>
                        {anomaly.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-text-primary">{anomaly.description}</p>
                  </div>
                </div>

                {/* Data Points */}
                <div className="mb-4 bg-card rounded-button p-4 border border-border">
                  <p className="text-xs font-bold text-text-secondary mb-3 uppercase">Data Points</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {anomaly.dataPoints.map((point, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="text-sm text-text-secondary">{point.label}</span>
                        <span className="text-sm font-bold text-text-primary">{point.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Filing References */}
                {anomaly.filingReferences.length > 0 && (
                  <div className="mb-4 bg-card rounded-button p-4 border border-border">
                    <p className="text-xs font-bold text-text-secondary mb-2 uppercase">Related Filings</p>
                    <div className="flex flex-wrap gap-2">
                      {anomaly.filingReferences.map((ref, idx) => (
                        <span key={idx} className="text-sm bg-page px-3 py-1 rounded-button border border-border">
                          {ref.id}
                          {ref.year && <span className="ml-1 text-text-secondary">({ref.year})</span>}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Handling Decision */}
                <div className="mb-4 bg-card rounded-button p-4 border border-border">
                  <p className="text-xs font-bold text-text-secondary mb-2 uppercase">Handling Decision</p>
                  <p className="text-sm text-text-primary">{anomaly.handlingDecision}</p>
                </div>

                {/* Impact */}
                <div className="bg-card rounded-button p-4 border border-border">
                  <p className="text-xs font-bold text-text-secondary mb-2 uppercase">Impact on Analysis</p>
                  <p className="text-sm text-text-primary">{anomaly.impact}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-card border border-border rounded-card p-6 shadow-card">
        <h3 className="font-bold text-text-primary mb-4">Audit Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-page rounded-button p-4 border border-border text-center">
            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Total Anomalies</p>
            <p className="text-3xl font-bold text-text-primary">{anomalies.length}</p>
          </div>
          <div className="bg-page rounded-button p-4 border border-border text-center">
            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Critical Issues</p>
            <p className="text-3xl font-bold text-critical-600">{anomalies.filter(a => a.severity === 'critical').length}</p>
          </div>
          <div className="bg-page rounded-button p-4 border border-border text-center">
            <p className="text-xs text-text-secondary uppercase font-bold mb-1">Warnings</p>
            <p className="text-3xl font-bold text-warning-600">{anomalies.filter(a => a.severity === 'warning').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
