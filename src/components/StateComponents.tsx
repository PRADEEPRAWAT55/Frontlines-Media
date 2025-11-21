import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
      <div className="loading-spinner"></div>
      <p style={{ marginLeft: '16px', color: '#4b5563', fontWeight: '500' }}>Loading companies...</p>
    </div>
  );
};

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="error-message">
      <p style={{ fontWeight: '600', marginBottom: '8px' }}>Error Loading Data</p>
      <p style={{ marginBottom: '16px' }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry}>Try Again</button>
      )}
    </div>
  );
};

export const EmptyState: React.FC = () => {
  return (
    <div className="empty-state">
      <h3>No Companies Found</h3>
      <p>Try adjusting your search or filter criteria</p>
    </div>
  );
};
