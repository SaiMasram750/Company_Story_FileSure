import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  emphasis?: 'positive' | 'negative' | 'neutral' | 'warning';
  children?: ReactNode;
}

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  emphasis = 'neutral',
  children,
}: MetricCardProps) {
  const bgColorMap = {
    positive: 'bg-success-50 border-border',
    negative: 'bg-critical-50 border-border',
    neutral: 'bg-card border-border',
    warning: 'bg-warning-50 border-border',
  };

  const textColorMap = {
    positive: 'text-success-600',
    negative: 'text-critical-600',
    neutral: 'text-text-primary',
    warning: 'text-warning-600',
  };

  const iconBgMap = {
    positive: 'bg-success-50',
    negative: 'bg-critical-50',
    neutral: 'bg-primary-50',
    warning: 'bg-warning-50',
  };

  return (
    <div className={`border rounded-card p-6 shadow-card ${bgColorMap[emphasis]}`}>
      <div className="flex items-start gap-4">
        {Icon && (
          <div className={`p-3 rounded-button ${iconBgMap[emphasis]} flex-shrink-0`}>
            <Icon className={`w-6 h-6 ${textColorMap[emphasis]}`} />
          </div>
        )}
        <div className="flex-1">
          <p className="text-sm font-medium text-text-secondary mb-1">{title}</p>
          <p className={`text-3xl font-bold ${textColorMap[emphasis]}`}>{value}</p>
          {description && <p className="text-sm text-text-secondary mt-2">{description}</p>}
          {children && <div className="mt-3">{children}</div>}
        </div>
      </div>
    </div>
  );
}
