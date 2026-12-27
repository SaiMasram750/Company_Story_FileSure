import { useState, useMemo } from 'react';
import { Search, AlertCircle, CheckCircle } from 'lucide-react';
import type { NormalizedFiling } from '../types/filing';

interface EvidenceExplorerProps {
  filings: NormalizedFiling[];
}

export function EvidenceExplorer({ filings }: EvidenceExplorerProps) {
  const [searchId, setSearchId] = useState('');
  const [filterYear, setFilterYear] = useState<string | null>(null);
  const [filterForm, setFilterForm] = useState<string | null>(null);
  const [selectedFiling, setSelectedFiling] = useState<NormalizedFiling | null>(null);

  // Get unique values for filters
  const uniqueYears = useMemo(() => {
    const years = new Set<string>();
    filings.forEach(f => {
      if (f.financial_year) years.add(f.financial_year);
    });
    return Array.from(years).sort();
  }, [filings]);

  const uniqueForms = useMemo(() => {
    const forms = new Set<string>();
    filings.forEach(f => forms.add(f.form));
    return Array.from(forms).sort();
  }, [filings]);

  // Filter filings
  const filtered = useMemo(() => {
    return filings.filter(f => {
      if (searchId && !f.id.toLowerCase().includes(searchId.toLowerCase())) return false;
      if (filterYear && f.financial_year !== filterYear) return false;
      if (filterForm && f.form !== filterForm) return false;
      return true;
    });
  }, [filings, searchId, filterYear, filterForm]);

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <h2 className="text-2xl font-serif font-semibold text-slate-900 mb-6">Filing Evidence Explorer</h2>

      {/* Filters */}
      <div className="bg-slate-50 p-4 rounded-lg mb-6 space-y-4">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
            <Search className="w-4 h-4" />
            Search Filing ID
          </label>
          <input
            type="text"
            placeholder="e.g., S1081"
            value={searchId}
            onChange={e => setSearchId(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Financial Year</label>
            <select
              value={filterYear || ''}
              onChange={e => setFilterYear(e.target.value || null)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Years</option>
              {uniqueYears.map(year => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Filing Type</label>
            <select
              value={filterForm || ''}
              onChange={e => setFilterForm(e.target.value || null)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Types</option>
              {uniqueForms.map(form => (
                <option key={form} value={form}>
                  {form}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filing List */}
      <div className="mb-6">
        <p className="text-sm text-slate-600 mb-3">
          {filtered.length} filing{filtered.length !== 1 ? 's' : ''} found
        </p>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {filtered.map(filing => (
            <button
              key={`${filing.id}-${filing.filed}`}
              onClick={() => setSelectedFiling(filing)}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                selectedFiling?.id === filing.id && selectedFiling?.filed === filing.filed
                  ? 'bg-blue-50 border-blue-300'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{filing.id}</p>
                  <p className="text-sm text-slate-600">
                    {filing.form}
                    {filing.financial_year && ` • ${filing.financial_year}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {filing.metadata.isPrimary && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                  {filing.metadata.isRevised && <AlertCircle className="w-5 h-5 text-blue-600" />}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Filing Details */}
      {selectedFiling && (
        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Filing Details: {selectedFiling.id}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Metadata */}
            <div>
              <h4 className="font-medium text-slate-900 mb-3">Filing Information</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <p className="text-slate-600">ID</p>
                  <p className="font-semibold text-slate-900">{selectedFiling.id}</p>
                </div>
                <div>
                  <p className="text-slate-600">Form Type</p>
                  <p className="font-semibold text-slate-900">{selectedFiling.form}</p>
                </div>
                <div>
                  <p className="text-slate-600">Filed Date</p>
                  <p className="font-semibold text-slate-900">{selectedFiling.filed}</p>
                </div>
                {selectedFiling.financial_year && (
                  <div>
                    <p className="text-slate-600">Financial Year</p>
                    <p className="font-semibold text-slate-900">{selectedFiling.financial_year}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Status & Metadata */}
            <div>
              <h4 className="font-medium text-slate-900 mb-3">Status & Metadata</h4>
              <div className="space-y-2">
                {selectedFiling.metadata.isPrimary && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <p className="text-sm font-semibold text-emerald-700">✓ Primary Account for {selectedFiling.financial_year}</p>
                    <p className="text-xs text-emerald-600 mt-1">Selected as primary for this financial year</p>
                  </div>
                )}
                {selectedFiling.metadata.isRevised && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm font-semibold text-blue-700">⚠ Revised Account</p>
                    <p className="text-xs text-blue-600 mt-1">This filing explicitly replaces earlier account</p>
                  </div>
                )}
                <div className="text-xs text-slate-600 space-y-1">
                  <p>Format: {selectedFiling.metadata.dateFormat || 'unknown'}</p>
                  <p>Unit: {selectedFiling.metadata.financialUnit || 'direct INR'}</p>
                  <p>Normalized: {selectedFiling.metadata.financialNormalized ? 'Yes' : 'No'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Data */}
          {(selectedFiling.revenue !== undefined || selectedFiling.profit !== undefined) && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="font-medium text-slate-900 mb-3">Financial Data (Normalized to INR)</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {selectedFiling.revenue !== undefined && (
                  <div className="bg-white rounded-lg p-3 border border-slate-200">
                    <p className="text-xs text-slate-600">Revenue</p>
                    <p className="font-semibold text-slate-900 text-sm">₹{(selectedFiling.revenue / 100000).toFixed(2)}L</p>
                  </div>
                )}
                {selectedFiling.profit !== undefined && (
                  <div className="bg-white rounded-lg p-3 border border-slate-200">
                    <p className="text-xs text-slate-600">Profit</p>
                    <p className={`font-semibold text-sm ${selectedFiling.profit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      ₹{(selectedFiling.profit / 100000).toFixed(2)}L
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Original Data */}
          <div className="mt-6 pt-6 border-t border-slate-200">
            <details className="cursor-pointer">
              <summary className="font-medium text-slate-900 hover:text-blue-600">View Original Raw Data</summary>
              <pre className="mt-3 bg-white p-3 rounded-lg border border-slate-200 text-xs overflow-auto max-h-48 text-slate-600">
                {JSON.stringify(selectedFiling.original, null, 2)}
              </pre>
            </details>
          </div>
        </div>
      )}
    </div>
  );
}
