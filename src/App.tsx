import { useEffect } from 'react';
import { getAllCompanies } from './api/companyApi';
import { useCompanyContext } from './context/CompanyContext';
import { CompanyList } from './components/CompanyList';
import { FilterControls } from './components/FilterControls';
import { LoadingSpinner, ErrorMessage } from './components/StateComponents';
import './App.css';

function App() {
  const { companies, setCompanies, loading, setLoading, error, setError } =
    useCompanyContext();

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAllCompanies();
        setCompanies(data);
      } catch (err) {
        setError(
          'Failed to fetch companies. Make sure JSON Server is running on http://localhost:3001'
        );
        console.error('Error fetching companies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, [setCompanies, setLoading, setError]);

  const industries = Array.from(new Set(companies.map((c) => c.industry))).sort();

  const handleRetry = () => {
    const fetchCompanies = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAllCompanies();
        setCompanies(data);
      } catch (err) {
        setError(
          'Failed to fetch companies. Make sure JSON Server is running on http://localhost:3001'
        );
        console.error('Error fetching companies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="header">
        <div className="container">
          <h1>Company Directory</h1>
          <p>Browse and filter through our comprehensive list of companies</p>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '40px', paddingBottom: '40px', flex: 1 }}>
        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!loading && !error && (
          <>
            <FilterControls industries={industries} />
            <CompanyList companies={companies} />
          </>
        )}
      </main>

      <footer className="footer">
        <p>© 2025 Company Directory. Built with React and Vite.</p>
      </footer>
    </div>
  );
}

export default App;
