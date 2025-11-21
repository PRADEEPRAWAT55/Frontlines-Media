import React from 'react';
import { useCompanyContext } from '../context/CompanyContext';

interface FilterControlsProps {
  industries: string[];
}

export const FilterControls: React.FC<FilterControlsProps> = ({ industries }) => {
  const { filters, updateFilters, resetFilters } = useCompanyContext();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilters({ searchTerm: e.target.value });
  };

  const handleIndustryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilters({ industry: e.target.value });
  };

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilters({ sortBy: e.target.value as 'name' | 'employees' | 'founded' });
  };

  const handleSortOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilters({ sortOrder: e.target.value as 'asc' | 'desc' });
  };

  return (
    <div className="filter-section">
      <h2>Filters</h2>
      <div className="filter-grid">
        <div className="filter-group">
          <label>Search Company</label>
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        <div className="filter-group">
          <label>Industry</label>
          <select value={filters.industry} onChange={handleIndustryChange}>
            <option value="">All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select value={filters.sortBy} onChange={handleSortByChange}>
            <option value="name">Name</option>
            <option value="employees">Employees</option>
            <option value="founded">Founded</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Order</label>
          <select value={filters.sortOrder} onChange={handleSortOrderChange}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <div className="filter-group">
          <button className="reset-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
};
