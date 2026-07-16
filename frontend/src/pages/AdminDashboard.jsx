import React, { useCallback, useEffect, useState } from 'react';
import Icon from '../components/ui/Icon';
import { useTheme } from '../context/ThemeContext';
import { fetchInquiries, deleteInquiry } from '../api/inquiryApi';
import { INDUSTRIES, COMPANY_SIZES } from '../data/content';

const STATUSES = ['new', 'contacted', 'closed'];
const PAGE_SIZE = 10;

function useDebouncedValue(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export default function AdminDashboard() {
  const { theme, toggleTheme } = useTheme();

  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  const [data, setData] = useState({ data: [], total: 0, pages: 1 });
  const [loadState, setLoadState] = useState('idle'); // idle | loading | error | ready
  const [errorMessage, setErrorMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const debouncedSearch = useDebouncedValue(search);

  // Reset to page 1 whenever a filter changes so results aren't hidden on a stale page.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, industry, companySize, status]);

  const load = useCallback(async () => {
    setLoadState('loading');
    setErrorMessage('');
    try {
      const result = await fetchInquiries({
        search: debouncedSearch,
        industry,
        companySize,
        status,
        page,
        limit: PAGE_SIZE,
      });
      setData(result);
      setLoadState('ready');
    } catch (err) {
      setLoadState('error');
      setErrorMessage(err.message || 'Could not load inquiries.');
    }
  }, [debouncedSearch, industry, companySize, status, page]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteInquiry(id);
      await load();
    } catch (err) {
      window.alert(err.message || 'Failed to delete inquiry.');
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setIndustry('');
    setCompanySize('');
    setStatus('');
  };

  const hasFilters = search || industry || companySize || status;
  const inquiries = data.data || [];

  return (
    <div className="admin">
      <header className="admin-header">
        <div className="container admin-header-inner">
          <a href="#/" className="brand">
            <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="4.5" fill="var(--accent)" />
              <ellipse cx="16" cy="16" rx="14" ry="6" stroke="var(--accent-2)" strokeWidth="1.6" />
              <circle cx="28" cy="16" r="1.8" fill="var(--accent-2)" />
            </svg>
            Orbitly <span className="admin-tag">Admin</span>
          </a>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} />
            </button>
            <a href="#/" className="btn btn-ghost btn-sm">
              Back to site
            </a>
          </div>
        </div>
      </header>

      <main className="container admin-main">
        <div className="admin-title-row">
          <div>
            <h1>Product inquiries</h1>
            <p className="admin-subtitle">
              {loadState === 'ready' ? `${data.total} total inquiry${data.total === 1 ? '' : 'ies'}` : ' '}
            </p>
          </div>
        </div>

        <div className="admin-filters card">
          <div className="admin-filters-row">
            <div className="admin-search">
              <Icon name="insights" size={16} />
              <input
                type="text"
                placeholder="Search by name, company, or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search inquiries"
              />
            </div>

            <select value={industry} onChange={(e) => setIndustry(e.target.value)} aria-label="Filter by industry">
              <option value="">All industries</option>
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>

            <select
              value={companySize}
              onChange={(e) => setCompanySize(e.target.value)}
              aria-label="Filter by company size"
            >
              <option value="">All sizes</option>
              {COMPANY_SIZES.map((s) => (
                <option key={s} value={s}>
                  {s} employees
                </option>
              ))}
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
              <option value="">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                Clear
              </button>
            )}
          </div>
        </div>

        {loadState === 'error' && (
          <div className="form-banner error" role="alert" style={{ marginTop: 20 }}>
            <Icon name="close" size={18} />
            {errorMessage}
            {errorMessage.toLowerCase().includes('fetch') && ' — is the backend running?'}
          </div>
        )}

        <div className="card admin-table-card">
          {loadState === 'loading' && (
            <div className="admin-empty">
              <p>Loading inquiries…</p>
            </div>
          )}

          {loadState === 'ready' && inquiries.length === 0 && (
            <div className="admin-empty">
              <p>{hasFilters ? 'No inquiries match these filters.' : 'No inquiries yet.'}</p>
            </div>
          )}

          {loadState === 'ready' && inquiries.length > 0 && (
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Contact</th>
                    <th>Company</th>
                    <th>Industry</th>
                    <th>Size</th>
                    <th>Status</th>
                    <th>Received</th>
                    <th aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inq) => (
                    <tr key={inq._id}>
                      <td>
                        <strong>{inq.fullName}</strong>
                        <span className="admin-subtext">{inq.email}</span>
                      </td>
                      <td>{inq.companyName}</td>
                      <td>{inq.industry}</td>
                      <td>{inq.companySize}</td>
                      <td>
                        <span className={`status-pill status-${inq.status}`}>{inq.status}</span>
                      </td>
                      <td className="admin-subtext">
                        {new Date(inq.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleDelete(inq._id)}
                          disabled={deletingId === inq._id}
                        >
                          {deletingId === inq._id ? 'Deleting…' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {loadState === 'ready' && data.pages > 1 && (
          <div className="admin-pagination">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page {page} of {data.pages}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setPage((p) => Math.min(data.pages, p + 1))}
              disabled={page >= data.pages}
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
