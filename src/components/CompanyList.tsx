import React, { useState, useMemo, useEffect } from 'react';
import type { Company } from '../api/companyApi';
import { CompanyCard } from './CompanyCard';
import { Pagination } from './Pagination';
import { EmptyState } from './StateComponents';
import { useCompanyContext } from '../context/CompanyContext';

interface CompanyListProps {
  companies: Company[];
}

const ITEMS_PER_PAGE = 6;

export const CompanyList: React.FC<CompanyListProps> = ({ companies }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { filters } = useCompanyContext();

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const processedCompanies = useMemo(() => {
    let result = [...companies];

    if (filters.searchTerm) {
      result = result.filter(
        (company) =>
          company.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          company.location.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          company.description.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    if (filters.industry) {
      result = result.filter((company) => company.industry === filters.industry);
    }

    // Sorting
    result.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (filters.sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'employees':
          aValue = a.employees;
          bValue = b.employees;
          break;
        case 'founded':
          aValue = a.founded;
          bValue = b.founded;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return filters.sortOrder === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else {
        return filters.sortOrder === 'asc'
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number);
      }
    });

    return result;
  }, [companies, filters]);

  // Pagination
  const totalPages = Math.ceil(processedCompanies.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCompanies = processedCompanies.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  if (processedCompanies.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      <div className="results-counter">
        Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, processedCompanies.length)} of {processedCompanies.length} companies
      </div>

      <div className="company-grid">
        {paginatedCompanies.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};
