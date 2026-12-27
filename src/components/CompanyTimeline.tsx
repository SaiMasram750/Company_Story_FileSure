import { Calendar, FileText, Users, ArrowUpRight, ArrowDownRight, DollarSign, Building2 } from 'lucide-react';
import type { Filing } from '../types';
import { parseDate, formatINR } from '../utils';

interface CompanyTimelineProps {
  filings: Filing[];
}

const formIcons: Record<string, any> = {
  'Accounts': FileText,
  'Incorporation': Building2,
  'Annual return': Users,
  'Share allotment': ArrowUpRight,
  'Loan registered': DollarSign,
  'Loan repaid': DollarSign,
  'Director left': ArrowDownRight,
  'Director joined': ArrowUpRight,
};

const formColors: Record<string, string> = {
  'Accounts': 'bg-blue-50 text-blue-600',
  'Incorporation': 'bg-purple-50 text-purple-600',
  'Annual return': 'bg-green-50 text-green-600',
  'Share allotment': 'bg-orange-50 text-orange-600',
  'Loan registered': 'bg-red-50 text-red-600',
  'Loan repaid': 'bg-green-50 text-green-600',
  'Director left': 'bg-gray-50 text-gray-600',
  'Director joined': 'bg-teal-50 text-teal-600',
};

export function CompanyTimeline({ filings }: CompanyTimelineProps) {
  const formatDate = (dateStr: string) => {
    const date = parseDate(dateStr);
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const getFilingDescription = (filing: Filing): string => {
    switch (filing.form) {
      case 'Accounts':
        return `Revenue: ${formatINR(filing.revenue!)} | Profit: ${formatINR(filing.profit!)}`;
      case 'Incorporation':
        return `Capital: ${formatINR(filing.capital_inr!)}`;
      case 'Annual return':
        return `Shareholders: ${filing.shareholders}`;
      case 'Share allotment':
        return `Shares: ${filing.shares!.toLocaleString()} | Raised: ${formatINR(filing.raised_inr!)}`;
      case 'Loan registered':
        return `Lender: ${filing.lender} | Amount: ${formatINR(filing.amount_inr!)}`;
      case 'Loan repaid':
        return `Lender: ${filing.lender} | Amount: ${formatINR(filing.amount_inr!)}`;
      case 'Director left':
        return `Director: ${filing.name}`;
      case 'Director joined':
        return `Director: ${filing.name}`;
      default:
        return '';
    }
  };

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-serif font-semibold text-gray-900 mb-6">Company Timeline</h2>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        <div className="space-y-6">
          {filings.map((filing, index) => {
            const Icon = formIcons[filing.form] || FileText;
            const colorClass = formColors[filing.form] || 'bg-gray-50 text-gray-600';

            return (
              <div key={`${filing.id}-${index}`} className="relative pl-12">
                <div className={`absolute left-2 w-5 h-5 rounded-full border-2 border-white shadow-sm flex items-center justify-center ${colorClass}`}>
                  <Icon className="w-3 h-3" />
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-gray-900">{filing.form}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(filing.filed)}
                    </span>
                  </div>
                  {filing.financial_year && (
                    <p className="text-xs text-gray-500 mb-1">Financial Year: {filing.financial_year}</p>
                  )}
                  <p className="text-sm text-gray-600">{getFilingDescription(filing)}</p>
                  {filing.note && (
                    <p className="text-xs text-orange-600 mt-1">{filing.note}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
