import { AlertCircle, X } from 'lucide-react';
import { useState } from 'react';
import type { ValidationError } from '../types/filing';

interface ValidationWarningsProps {
  warnings: ValidationError[];
}

export function ValidationWarnings({ warnings }: ValidationWarningsProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || warnings.length === 0) {
    return null;
  }

  // Group warnings by severity
  const warningsByField = warnings.reduce(
    (acc, warning) => {
      const key = warning.field;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(warning);
      return acc;
    },
    {} as Record<string, ValidationError[]>
  );

  return (
    <div className="bg-warning-50 border border-border rounded-card p-6 shadow-card mb-8 mx-4 sm:mx-6 lg:mx-8 mt-4">
      <div className="flex gap-4">
        <AlertCircle className="w-6 h-6 text-warning-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-bold text-text-primary mb-4">Data Quality Observations</h3>

          <div className="space-y-3">
            {Object.entries(warningsByField).map(([field, fieldWarnings]) => (
              <div key={field} className="bg-card rounded-button p-3 border border-border">
                <p className="text-sm font-semibold text-text-primary mb-2">{field}</p>
                <ul className="space-y-1">
                  {fieldWarnings.map((warning, idx) => (
                    <li key={idx} className="text-sm text-text-secondary">
                      {warning.error}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-xs text-text-secondary mt-4">
            These observations highlight data consistency notes. All warnings are documented and do not prevent proper analysis.
          </p>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-text-secondary hover:text-text-primary flex-shrink-0 p-1"
          aria-label="Dismiss warnings"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
