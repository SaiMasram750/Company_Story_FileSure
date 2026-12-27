import { useState } from 'react';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { ValidationWarnings } from './components/ValidationWarnings';
import { StoryLayout } from './components/StoryLayout';
import { Explorer } from './pages/Explorer';
import { EvidenceExplorer } from './pages/EvidenceExplorer';
import { AnomalyAuditTrail } from './components/AnomalyAuditTrail';
import { OneMinuteStory } from './components/OneMinuteStory';
import { useCompanyData } from './hooks/useCompanyData';
import { generateFinancialNarrative } from './lib/generateInsights';
import { BookOpen, BarChart3, FileText, AlertTriangle } from 'lucide-react';

type TabType = 'story' | 'explorer' | 'evidence' | 'anomalies';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('story');
  const { company, primaryAccounts, filings, warnings, isReady, error, loading } = useCompanyData();

  if (loading) {
    return <LoadingState />;
  }

  if (error || !isReady) {
    return <ErrorState error={error || 'No data available'} />;
  }

  if (!company) {
    return <ErrorState error="No company data available" />;
  }

  // Generate financial narrative from primary accounts
  const narrative = generateFinancialNarrative(primaryAccounts, company);

  const tabs = [
    { id: 'story' as TabType, label: 'Financial Story', icon: BookOpen },
    { id: 'explorer' as TabType, label: 'Interactive Explorer', icon: BarChart3 },
    { id: 'evidence' as TabType, label: 'Evidence Explorer', icon: FileText },
    { id: 'anomalies' as TabType, label: 'Anomaly Audit', icon: AlertTriangle },
  ];

  return (
    <>
      {/* Page Background */}
      <div className="min-h-screen bg-page">
        {/* Show validation warnings if any */}
        {warnings.length > 0 && <ValidationWarnings warnings={warnings} />}

        {/* Main container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Company Header */}
          <header className="mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-2">
                  {company}
                </h1>
                <p className="text-text-secondary text-lg">
                  Financial Data Analysis & Exploration
                </p>
              </div>
              <OneMinuteStory narrative={narrative} company={company} />
            </div>
          </header>

          {/* Navigation Tabs */}
          <nav className="mb-8 bg-card border border-border rounded-card shadow-card overflow-hidden">
            <div className="flex flex-wrap">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 sm:px-6 py-4 font-medium transition-all border-b-2 ${
                      isActive
                        ? 'border-primary-600 text-primary-600 bg-primary-50'
                        : 'border-transparent text-text-secondary hover:text-text-primary bg-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden text-xs">{tab.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Tab Content */}
          <div>
            {activeTab === 'story' && <StoryLayout company={company} narrative={narrative} filings={filings} />}
            {activeTab === 'explorer' && (
              <div className="bg-card rounded-card border border-border shadow-card overflow-hidden">
                <div className="p-6 sm:p-8">
                  <Explorer filings={filings} />
                </div>
              </div>
            )}
            {activeTab === 'evidence' && (
              <div className="bg-card rounded-card border border-border shadow-card overflow-hidden">
                <div className="p-6 sm:p-8">
                  <EvidenceExplorer filings={filings} />
                </div>
              </div>
            )}
            {activeTab === 'anomalies' && (
              <div className="bg-card rounded-card border border-border shadow-card overflow-hidden">
                <div className="p-6 sm:p-8">
                  <AnomalyAuditTrail filings={filings} />
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-border">
            <p className="text-center text-sm text-text-secondary">
              All data sourced from official filing records. Financial figures are as reported, with no interpolation or adjustment.
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
