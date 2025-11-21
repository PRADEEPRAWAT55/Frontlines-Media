import React from 'react';
import type { Company } from '../api/companyApi';

interface CompanyCardProps {
  company: Company;
}

export const CompanyCard: React.FC<CompanyCardProps> = ({ company }) => {
  return (
    <div className="company-card">
      <div className="company-card-header">
        <h3>{company.name}</h3>
        <span className="company-badge">{company.industry}</span>
      </div>
      <p>{company.description}</p>
      <div className="company-info">
        <div className="company-info-item">
          <span className="company-info-label">Location</span>
          <span className="company-info-value">{company.location}</span>
        </div>
        <div className="company-info-item">
          <span className="company-info-label">Founded</span>
          <span className="company-info-value">{company.founded}</span>
        </div>
        <div className="company-info-item">
          <span className="company-info-label">Employees</span>
          <span className="company-info-value">{company.employees.toLocaleString()}</span>
        </div>
        <div className="company-info-item">
          <span className="company-info-label">ID</span>
          <span className="company-info-value">#{company.id}</span>
        </div>
      </div>
    </div>
  );
};
