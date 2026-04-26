import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

const FILTERS = [
  { label: 'All', value: 'All' },
  { label: 'Eligible', value: 'Eligible' },
  { label: 'Not Eligible', value: 'Not Eligible' },
  { label: 'Vendor', value: 'vendor' },
  { label: 'Farmer', value: 'farmer' },
  { label: 'Gig', value: 'gig' },
  { label: 'Daily Wage', value: 'daily_wage' },
];

export default function Lender() {
  const [applicants, setApplicants] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${BACKEND_URL}/applicants`, {
      headers: { 'ngrok-skip-browser-warning': 'true' }
    })
      .then(res => setApplicants(res.data))
      .catch(() => {
        // Mock data if endpoint not ready
        setApplicants([
          { name: 'Ramesh', risk_score: 78, eligible: true, income_type: 'vendor' },
          { name: 'Vrushali', risk_score: 82, eligible: true, income_type: 'vendor' },
          { name: 'Suresh', risk_score: 20, eligible: false, income_type: 'farmer' },
          { name: 'Priya', risk_score: 65, eligible: true, income_type: 'gig' },
          { name: 'Mohan', risk_score: 35, eligible: false, income_type: 'daily_wage' },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = applicants.filter(a => {
  if (filter === 'All') return true;
  if (filter === 'Eligible') return a.eligible;
  if (filter === 'Not Eligible') return !a.eligible;
  return a.income_type === filter;
});
  const scoreColor = (s) => s >= 60 ? '#16A34A' : s >= 40 ? '#E8A020' : '#DC2626';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', padding: '36px 24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '6px' }}>
            🏦 Lender Dashboard
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            All evaluated applicants — filter by eligibility or income type
          </p>
        </div>

        {/* Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '14px', marginBottom: '24px'
        }}>
          {[
            { label: 'Total Applicants', value: applicants.length, color: 'var(--accent)' },
            { label: 'Eligible', value: applicants.filter(a => a.eligible).length, color: 'var(--success)' },
            { label: 'Not Eligible', value: applicants.filter(a => !a.eligible).length, color: 'var(--danger)' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{
              background: 'var(--card)', borderRadius: '12px',
              padding: '18px', border: '1px solid var(--border)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', color }}>{value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {FILTERS.map(f => (
  <button key={f.value} onClick={() => setFilter(f.value)} style={{
    background: filter === f.value ? 'var(--accent)' : 'var(--card)',
    color: filter === f.value ? '#fff' : 'var(--text-muted)',
    border: `1px solid ${filter === f.value ? 'var(--accent)' : 'var(--border)'}`,
    padding: '7px 18px', borderRadius: '20px',
    fontSize: '0.82rem', fontWeight: '700', cursor: 'pointer'
  }}>
    {f.label}
  </button>
))}
        </div>

        {/* Table */}
        <div style={{
          background: 'var(--card)', borderRadius: '16px',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(27,43,94,0.06)'
        }}>
          {/* Table Header */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
            padding: '14px 24px',
            background: 'var(--primary)',
            fontSize: '0.72rem', fontWeight: '700',
            color: '#90C4F4', textTransform: 'uppercase', letterSpacing: '1px'
          }}>
            <span>Name</span>
            <span>Score</span>
            <span>Eligible</span>
            <span>Income Type</span>
          </div>

          {loading ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading applicants...
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No applicants found for this filter.
            </div>
          ) : (
            filtered.map((a, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
                padding: '16px 24px',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                alignItems: 'center',
                background: i % 2 === 0 ? '#fff' : 'var(--background)'
              }}>
                <div style={{ fontWeight: '700', color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                  {a.name}
                </div>
                <div style={{ fontWeight: '800', color: scoreColor(a.risk_score), fontSize: '1rem' }}>
                  {a.risk_score}/100
                </div>
                <div>
                  <span style={{
                    background: a.eligible ? '#dcfce7' : '#fee2e2',
                    color: a.eligible ? '#15803d' : '#991b1b',
                    borderRadius: '20px', padding: '4px 12px',
                    fontSize: '0.75rem', fontWeight: '700'
                  }}>
                    {a.eligible ? 'YES ✓' : 'NO ✗'}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.82rem', color: 'var(--text-muted)',
                  fontWeight: '600', textTransform: 'capitalize'
                }}>
                  {a.income_type?.replace('_', ' ')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}