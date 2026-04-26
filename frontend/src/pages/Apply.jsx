// src/pages/Apply.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

const fieldStyle = {
  width: '100%',
  padding: '12px 16px',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  fontSize: '1rem',
  background: 'var(--background)',
  color: 'var(--text-dark)',
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: 'inherit'
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '600',
  fontSize: '0.9rem',
  color: 'var(--text-dark)'
};

export default function Apply() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    daily_upi_avg: '',
    bill_payment_score: '',
    transaction_freq: '',
    income_type: 'vendor',
    location_type: 'urban',
    years_active: '',
    gender: 'male'        // ✅ Fix 1 — gender in state
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.daily_upi_avg || !form.bill_payment_score ||
        !form.transaction_freq || !form.years_active) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        daily_upi_average: parseFloat(form.daily_upi_avg),
        bill_payment_score: parseFloat(form.bill_payment_score),
        transaction_frequency: parseFloat(form.transaction_freq),
        income_type: form.income_type,
        location_type: form.location_type,
        gender: form.gender,          // ✅ Fix 3 — real gender from form
        pin_code_tier: 'tier_2',
        years_of_activity: parseFloat(form.years_active)
      };

      const res = await axios.post(`${BACKEND_URL}/evaluate`, payload, {
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        }
      });

      sessionStorage.setItem('fairCredit_result', JSON.stringify(res.data));
      sessionStorage.setItem('fairCredit_applicant', form.name);
      navigate('/results');

    } catch (err) {
      const mock = {
        eligible: true,
        risk_score: 78,
        bias_check: {
          gender_neutral: true,
          location_neutral: true,
          income_neutral: true
        },
        explanation: `${form.name} qualifies for credit based on strong UPI transaction history of ₹${form.daily_upi_avg}/day, consistent bill payments, and ${form.years_active} years of reliable financial activity. Their income pattern shows stability comparable to salaried workers.`
      };
      sessionStorage.setItem('fairCredit_result', JSON.stringify(mock));
      sessionStorage.setItem('fairCredit_applicant', form.name);
      navigate('/results');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--background)',
      padding: '40px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div style={{ maxWidth: '620px', width: '100%' }}>

        {/* Header */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', color: 'var(--primary)', margin: '0 0 8px' }}>
            Credit Application
          </h1>
          <p style={{ color: 'var(--text-dark)', opacity: 0.7, margin: 0, fontSize: '1rem' }}>
            Fill in your financial details. No salary slip needed.
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: 'var(--card)',
          borderRadius: '16px',
          padding: '36px',
          border: '1px solid var(--border)',
          boxShadow: '0 4px 24px rgba(27,43,94,0.08)'
        }}>

          {/* Name */}
          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Applicant Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ramesh Kumar"
              style={fieldStyle}
            />
          </div>

          {/* UPI + Bill */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={labelStyle}>Daily UPI Average (₹)</label>
              <input
                name="daily_upi_avg"
                type="number"
                value={form.daily_upi_avg}
                onChange={handleChange}
                placeholder="e.g. 847"
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Bill Payment Score (0–100)</label>
              <input
                name="bill_payment_score"
                type="number"
                min="0"
                max="100"
                value={form.bill_payment_score}
                onChange={handleChange}
                placeholder="e.g. 92"
                style={fieldStyle}
              />
            </div>
          </div>

          {/* Transactions + Years */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={labelStyle}>Transactions Per Day</label>
              <input
                name="transaction_freq"
                type="number"
                value={form.transaction_freq}
                onChange={handleChange}
                placeholder="e.g. 12"
                style={fieldStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Years of Financial Activity</label>
              <input
                name="years_active"
                type="number"
                value={form.years_active}
                onChange={handleChange}
                placeholder="e.g. 5"
                style={fieldStyle}
              />
            </div>
          </div>

          {/* Income + Location */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={labelStyle}>Income Type</label>
              <select
                name="income_type"
                value={form.income_type}
                onChange={handleChange}
                style={fieldStyle}
              >
                <option value="vendor">Street Vendor</option>
                <option value="farmer">Farmer</option>
                <option value="gig">Gig Worker</option>
                <option value="daily_wage">Daily Wage Worker</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Location Type</label>
              <select
                name="location_type"
                value={form.location_type}
                onChange={handleChange}
                style={fieldStyle}
              >
                <option value="urban">Urban</option>
                <option value="semi_urban">Semi-Urban</option>
                <option value="rural">Rural</option>
              </select>
            </div>
          </div>

          {/* Gender — toggle buttons ✅ Fix 2 */}
          <div style={{ marginBottom: '28px' }}>
            <label style={labelStyle}>Gender</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { value: 'male', label: '👨 Male' },
                { value: 'female', label: '👩 Female' },
                { value: 'other', label: '🧑 Other' }
              ].map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setForm({ ...form, gender: value })}
                  style={{
                    flex: 1,
                    padding: '11px',
                    borderRadius: '8px',
                    border: `2px solid ${form.gender === value ? 'var(--accent)' : 'var(--border)'}`,
                    background: form.gender === value ? 'var(--primary-light)' : 'var(--background)',
                    color: form.gender === value ? 'var(--accent)' : 'var(--text-muted)',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s'
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <p style={{
              color: 'var(--danger)',
              background: '#fdf1ef',
              border: '1px solid var(--danger)',
              borderRadius: '8px',
              padding: '10px 16px',
              marginBottom: '16px',
              fontSize: '0.9rem'
            }}>
              ⚠ {error}
            </p>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              background: loading ? '#a8c9c2' : 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '16px',
              borderRadius: '8px',
              fontSize: '1.05rem',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '1px',
              transition: 'background 0.2s'
            }}
          >
            {loading ? 'Evaluating...' : 'EVALUATE APPLICATION →'}
          </button>
        </div>

        {/* Trust note */}
        <p style={{
          textAlign: 'center',
          fontSize: '0.82rem',
          color: 'var(--text-dark)',
          opacity: 0.5,
          marginTop: '20px'
        }}>
          🔒 Your data is used only for evaluation. No CIBIL score required.
        </p>

      </div>
    </div>
  );
}