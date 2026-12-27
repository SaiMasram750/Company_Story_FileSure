import { useCompanyData } from './useCompanyData';

/**
 * Helper hook for common data access patterns
 * Provides convenience methods built on useCompanyData
 */
export function useCompanyDataHelpers() {
  const data = useCompanyData();

  /**
   * Get all years with financial data
   */
  const years = data.getFinancialYears();

  /**
   * Get latest financial year
   */
  const latestYear = years.length > 0 ? years[years.length - 1] : null;

  /**
   * Get latest primary account
   */
  const latestAccount = latestYear ? data.getPrimaryAccount(latestYear) : null;

  /**
   * Get all years that have duplicate filings
   */
  const yearsWithDuplicates = data.duplicates
    .map(dup => {
      // Extract year from filing ID in the duplicate
      const filingIds = dup.ids[0];
      const filing = data.filings.find(f => `${f.id}@${f.filed}` === filingIds);
      return filing?.financial_year;
    })
    .filter((year): year is string => !!year);

  /**
   * Get all years that have validation warnings
   */
  const yearsWithWarnings = Array.from(
    new Set(
      data.warnings
        .map(w => {
          // Try to extract filing ID from warning
          const filingId = w.filingId;
          const filing = data.filings.find(f => f.id === filingId);
          return filing?.financial_year;
        })
        .filter((year): year is string => !!year)
    )
  );

  /**
   * Get financial data for a year with all variants
   */
  const getYearData = (year: string) => {
    return {
      primary: data.getPrimaryAccount(year),
      all: data.getFilingsForYear(year),
      hasDuplicates: yearsWithDuplicates.includes(year),
      hasWarnings: yearsWithWarnings.includes(year),
    };
  };

  /**
   * Get comparison between two years
   */
  const compareYears = (year1: string, year2: string) => {
    const acc1 = data.getPrimaryAccount(year1);
    const acc2 = data.getPrimaryAccount(year2);

    if (!acc1 || !acc2) {
      return null;
    }

    const revenueChange = acc2.revenue && acc1.revenue ? acc2.revenue - acc1.revenue : null;
    const profitChange = acc2.profit && acc1.profit ? acc2.profit - acc1.profit : null;
    const revenueChangePercent =
      acc1.revenue && revenueChange !== null ? ((revenueChange / acc1.revenue) * 100) : null;
    const profitChangePercent =
      acc1.profit && profitChange !== null ? ((profitChange / acc1.profit) * 100) : null;

    return {
      year1,
      year2,
      revenue: { from: acc1.revenue, to: acc2.revenue, change: revenueChange, percentChange: revenueChangePercent },
      profit: { from: acc1.profit, to: acc2.profit, change: profitChange, percentChange: profitChangePercent },
    };
  };

  /**
   * Get years sorted with latest first
   */
  const yearsDescending = [...years].reverse();

  /**
   * Get years with both revenue and profit data
   */
  const yearsWithCompleteData = years.filter(year => {
    const account = data.getPrimaryAccount(year);
    return account && account.revenue !== undefined && account.profit !== undefined;
  });

  /**
   * Get metadata about the dataset
   */
  const metadata = {
    totalFilings: data.filings.length,
    totalAccountsFilings: data.accountsFilings.length,
    totalPrimaryAccounts: data.primaryAccounts.length,
    totalDuplicates: data.duplicates.length,
    totalWarnings: data.warnings.length,
    totalErrors: data.errors.length,
    yearsWithData: years.length,
    yearsWithDuplicates: yearsWithDuplicates.length,
    yearsWithWarnings: yearsWithWarnings.length,
  };

  return {
    ...data,
    // Additional helpers
    years,
    latestYear,
    latestAccount,
    yearsWithDuplicates,
    yearsWithWarnings,
    yearsDescending,
    yearsWithCompleteData,
    metadata,
    // Methods
    getYearData,
    compareYears,
  };
}
