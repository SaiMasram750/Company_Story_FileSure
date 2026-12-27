import { useState } from 'react';
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { TrendingUp, AlertCircle } from 'lucide-react';
import type { NormalizedFiling } from '../types/filing';
import { getAllYearMetrics } from '../lib/calculations';
import { formatINR, formatPercentage } from '../utils';

interface ExplorerProps {
  filings: NormalizedFiling[];
}

export function Explorer({ filings }: ExplorerProps) {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const yearMetrics = getAllYearMetrics(filings);
  const years = yearMetrics.map(y => y.year);

  // Prepare chart data
  const chartData = yearMetrics.map(year => ({
    year: year.year,
    revenue: year.revenue !== null ? year.revenue : null,
    profit: year.profit !== null ? year.profit : null,
    profitMargin: year.profitMargin,
  }));

  // Get selected year details
  const selectedMetrics = selectedYear ? yearMetrics.find(y => y.year === selectedYear) : null;
  const selectedFilings = selectedYear ? filings.filter(f => f.financial_year === selectedYear && f.form === 'Accounts') : [];

  // Check if filing is primary or revised
  const isPrimary = (filing: NormalizedFiling) => filing.metadata.isPrimary;
  const isRevised = (filing: NormalizedFiling) => filing.metadata.isRevised;

  // Custom tooltip
  const CustomTooltip = (props: any) => {
    const { active, payload, label } = props;
    if (!active || !payload || !payload.length) return null;

    return (
      <div className="bg-card border border-border rounded-card shadow-card p-3">
        <p className="font-semibold text-text-primary mb-2">{label}</p>
        {payload.map((entry: any, idx: number) => (
          <div key={idx}>
            {entry.dataKey === 'revenue' && entry.value !== null && (
              <p className="text-sm text-primary-600">Revenue: {formatINR(entry.value)}</p>
            )}
            {entry.dataKey === 'profit' && entry.value !== null && (
              <p className={`text-sm ${entry.value >= 0 ? 'text-success-600' : 'text-critical-600'}`}>
                Profit: {formatINR(entry.value)}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-text-primary mb-6">Interactive Financial Explorer</h2>

      {/* Chart */}
      <div className="mb-8 h-96 bg-card rounded-card border border-border p-4 shadow-card">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
            <XAxis
              dataKey="year"
              angle={-45}
              textAnchor="end"
              height={100}
              tick={{ fontSize: 12 }}
              stroke="#73777F"
            />
            <YAxis stroke="#73777F" tickFormatter={v => formatINR(v).split(' ')[0]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="revenue" fill="#A65BB5" name="Revenue" radius={[8, 8, 0, 0]} />
            <Bar dataKey="profit" fill="#23845B" name="Profit" radius={[8, 8, 0, 0]} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Year Selection */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-text-primary mb-2">Select Financial Year</label>
        <select
          value={selectedYear || ''}
          onChange={e => setSelectedYear(e.target.value || null)}
          className="w-full px-4 py-2 border border-border rounded-button focus:outline-none focus:ring-2 focus:ring-primary-600 bg-card text-text-primary"
        >
          <option value="">Choose a year...</option>
          {years.map(year => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Year Details */}
      {selectedMetrics && (
        <div className="bg-primary-50 rounded-card p-6 border border-border">
          <h3 className="text-lg font-bold text-text-primary mb-6">Financial Year: {selectedMetrics.year}</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {selectedMetrics.revenue !== null && (
              <div className="bg-card rounded-button p-4 border border-border shadow-card">
                <p className="text-sm text-text-secondary mb-1">Revenue</p>
                <p className="text-2xl font-bold text-primary-600">{formatINR(selectedMetrics.revenue)}</p>
              </div>
            )}

            {selectedMetrics.profit !== null && (
              <div className={`bg-card rounded-button p-4 border ${selectedMetrics.profit >= 0 ? 'border-border' : 'border-border'} shadow-card`}>
                <p className="text-sm text-text-secondary mb-1">Profit</p>
                <p className={`text-2xl font-bold ${selectedMetrics.profit >= 0 ? 'text-success-600' : 'text-critical-600'}`}>
                  {formatINR(selectedMetrics.profit)}
                </p>
              </div>
            )}

            {selectedMetrics.profitMargin !== null && (
              <div className="bg-card rounded-button p-4 border border-border shadow-card">
                <p className="text-sm text-text-secondary mb-1">Profit Margin</p>
                <p className={`text-2xl font-bold ${selectedMetrics.profitMargin >= 0 ? 'text-success-600' : 'text-critical-600'}`}>
                  {formatPercentage(selectedMetrics.profitMargin)}
                </p>
              </div>
            )}
          </div>

          {/* Filings for selected year */}
          {selectedFilings.length > 0 && (
            <div className="bg-card rounded-button p-4 border border-border">
              <h4 className="font-bold text-text-primary mb-4">Account Filings</h4>
              <div className="space-y-2">
                {selectedFilings.map(filing => (
                  <div key={filing.id} className="flex items-center justify-between p-3 bg-page rounded-button border border-border">
                    <div className="flex-1">
                      <p className="font-medium text-text-primary">
                        Filing {filing.id}
                        {isPrimary(filing) && <span className="ml-2 text-xs bg-success-50 text-success-600 px-2 py-1 rounded-button">PRIMARY</span>}
                        {isRevised(filing) && <span className="ml-2 text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-button">REVISED</span>}
                      </p>
                      <p className="text-sm text-text-secondary">Filed: {filing.filed}</p>
                    </div>
                    <TrendingUp className="w-5 h-5 text-text-secondary" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedFilings.length === 0 && (
            <div className="bg-warning-50 border border-border rounded-card p-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning-600" />
              <p className="text-sm text-warning-600">No account filings found for this year</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
