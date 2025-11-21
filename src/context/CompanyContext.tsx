import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Company } from '../api/companyApi';

interface CompanyContextType {
  companies: Company[];
  setCompanies: (companies: Company[]) => void;
  filteredCompanies: Company[];
  setFilteredCompanies: (companies: Company[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  filters: {
    searchTerm: string;
    industry: string;
    sortBy: 'name' | 'employees' | 'founded';
    sortOrder: 'asc' | 'desc';
  };
  updateFilters: (filters: Partial<CompanyContextType['filters']>) => void;
  resetFilters: () => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

const defaultFilters = {
  searchTerm: '',
  industry: '',
  sortBy: 'name' as 'name' | 'employees' | 'founded',
  sortOrder: 'asc' as 'asc' | 'desc',
};

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState(defaultFilters);

  const updateFilters = useCallback((newFilters: Partial<CompanyContextType['filters']>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  return (
    <CompanyContext.Provider
      value={{
        companies,
        setCompanies,
        filteredCompanies,
        setFilteredCompanies,
        loading,
        setLoading,
        error,
        setError,
        filters,
        updateFilters,
        resetFilters,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompanyContext must be used within CompanyProvider');
  }
  return context;
};
