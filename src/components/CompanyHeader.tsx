import { Building2 } from 'lucide-react';

interface CompanyHeaderProps {
  companyName: string;
}

export function CompanyHeader({ companyName }: CompanyHeaderProps) {
  return (
    <header className="border-b border-gray-200 pb-6 mb-8">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-50 rounded-lg">
          <Building2 className="w-8 h-8 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-semibold text-gray-900">
            {companyName}
          </h1>
          <p className="text-sm text-gray-500 mt-1">Financial Story</p>
        </div>
      </div>
    </header>
  );
}
