import { TrendingUp, DollarSign, Percent } from 'lucide-react';
import type { FinancialMetrics } from '../types';
import { formatINR, formatPercentage } from '../utils';

interface FinancialSummaryProps {
  metrics: FinancialMetrics;
}

export function FinancialSummary({ metrics }: FinancialSummaryProps) {
  const cards = [
    {
      title: 'Latest Revenue',
      value: formatINR(metrics.latestRevenue),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Latest Profit',
      value: formatINR(metrics.latestProfit),
      icon: TrendingUp,
      color: metrics.latestProfit >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: metrics.latestProfit >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
    {
      title: 'Profit Margin',
      value: formatPercentage(metrics.profitMargin),
      icon: Percent,
      color: metrics.profitMargin >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: metrics.profitMargin >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
              <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
            </div>
            <div className={`p-3 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
