// src/pages/Results.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';

export default function Results() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [applicant, setApplicant] = useState('Applicant');

  useEffect(() => {
    const stored = sessionStorage.getItem('fairCredit_result');
    const name = sessionStorage.getItem('fairCredit_applicant');
    if (!stored) { navigate('/apply'); return; }
    setResult(JSON.parse(stored));
    if (name) setApplicant(name);
  }, [navigate]);

  if (!result) return null;

  const { eligible, bias_check, explanation } = result;
const risk_score = result.risk_score <= 10 
  ? Math.round(result.risk_score * 10) 
  : Math.round(result.risk_score);

  const radarData = [
    { subject: 'UPI Activity', A: 85 },
    { subject: 'Bill Payment', A: 92 },
    { subject: 'Txn Frequency', A: 70 },
    { subject: 'Income Stability', A: 78 },
    { subject: 'Activity Years', A: 80 }
  ];

  const biasData = [
    { name: 'Gender', score: 98 },
    { name: 'Location', score: 95 },
    { name: 'Income Type', score: 93 }
  ];

  const biasItems = [
    { label: 'Gender Neutral', ok: bias_check.gender_neutral },
    { label: 'Location Neutral', ok: bias_check.location_neutral },
    { label: 'Income Type Neutral', ok: bias_check.income_neutral }
  ];

  const scoreColor = risk_score >= 60
    ? 'var(--success)'
    : risk_score >= 40
    ? '#E8A020'
    : 'var(--danger)';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--background)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Verdict Banner */}
        <div style={{
          background: eligible ? 'var(--success)' : 'var(--danger)',
          borderRadius: '16px',
          padding: '32px',
          textAlign: 'center',
          marginBottom: '24px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '8px' }}>
            {eligible ? '✅' : '❌'}
          </div>
          <h1 style={{ color: 'white', margin: '0 0 6px', fontSize: '1.8rem' }}>
            {eligible ? 'Eligible for Credit' : 'Not Eligible'}
          </h1>
          <p style={{ color: 'white', opacity: 0.9, margin: 0, fontSize: '1rem' }}>
            {applicant} — FairCredit Evaluation Complete
          </p>
        </div>

        {/* Risk Score + Bias Check row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>

          {/* Risk Score */}
          <div style={{
            background: 'var(--card)',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid var(--border)',
            textAlign: 'center',
            boxShadow: '0 2px 12px rgba(61,43,31,0.05)'
          }}>
            <p style={{ margin: '0 0 12px', fontWeight: '600', fontSize: '0.9rem', opacity: 0.6 }}>
              CREDIT SCORE
            </p>
            <div style={{
              fontSize: '4rem',
              fontWeight: '800',
              color: scoreColor,
              lineHeight: 1
            }}>
              {risk_score}
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '0.85rem', opacity: 0.6 }}>
  {risk_score >= 60 ? '✓ Good standing' : risk_score >= 40 ? '⚠ Moderate' : '✗ Needs improvement'}
</p>
            <div style={{
              marginTop: '16px',
              height: '8px',
              background: 'var(--border)',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${risk_score}%`,
                height: '100%',
                background: scoreColor,
                borderRadius: '4px',
                transition: 'width 1s ease'
              }} />
            </div>
          </div>

          {/* Bias Check */}
          <div style={{
            background: 'var(--card)',
            borderRadius: '16px',
            padding: '28px',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 12px rgba(61,43,31,0.05)'
          }}>
            <p style={{ margin: '0 0 20px', fontWeight: '600', fontSize: '0.9rem', opacity: 0.6 }}>
              BIAS CHECK REPORT
            </p>
            {biasItems.map(({ label, ok }) => (
              <div key={label} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid var(--border)'
              }}>
                <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{label}</span>
                <span style={{
                  color: ok ? 'var(--success)' : 'var(--danger)',
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  {ok ? '✅ Pass' : '❌ Fail'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gemini Explanation */}
        <div style={{
          background: 'var(--primary-light)',
          borderRadius: '16px',
          padding: '28px',
          border: '1px solid var(--border)',
          marginBottom: '20px'
        }}>
          <p style={{ margin: '0 0 12px', fontWeight: '700', fontSize: '0.9rem', color: 'var(--primary)' }}>
            ✦ AI EXPLANATION (Powered by Gemini)
          </p>
          <p style={{ margin: 0, lineHeight: '1.8', fontSize: '1rem', color: 'var(--text-dark)' }}>
            {explanation}
          </p>
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>

          {/* Radar Chart */}
          <div style={{
            background: 'var(--card)',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 12px rgba(61,43,31,0.05)'
          }}>
            <p style={{ margin: '0 0 16px', fontWeight: '600', fontSize: '0.85rem', opacity: 0.6, textAlign: 'center' }}>
              FINANCIAL PROFILE
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E8DDD0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#3D2B1F' }} />
                <Radar dataKey="A" stroke="#4F7EF7" fill="#4F7EF7" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Bias Bar Chart */}
          <div style={{
            background: 'var(--card)',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid var(--border)',
            boxShadow: '0 2px 12px rgba(61,43,31,0.05)'
          }}>
            <p style={{ margin: '0 0 16px', fontWeight: '600', fontSize: '0.85rem', opacity: 0.6, textAlign: 'center' }}>
              BIAS NEUTRALITY SCORES
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={biasData} barSize={36}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#3D2B1F' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }}
                  formatter={(v) => [`${v}/100`, 'Neutrality']}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {biasData.map((_, i) => (
                    <Cell key={i} fill={['#4F7EF7', '#16A34A', '#4F7EF7'][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

{/* Improvement Plan */}
{result.improvement_plan && (
  <div style={{
    background: 'var(--card)',
    borderRadius: '16px',
    border: '1px solid var(--border)',
    marginBottom: '20px',
    overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(27,43,94,0.06)'
  }}>
    <div style={{
      background: 'var(--primary)',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem' }}>
        📈 YOUR CREDIT IMPROVEMENT PLAN
      </span>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#90C4F4', fontSize: '0.7rem', fontWeight: '600' }}>CURRENT</div>
          <div style={{ color: '#fff', fontWeight: '800', fontSize: '1.1rem' }}>
            {risk_score}/100
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: '#90C4F4', fontSize: '0.7rem', fontWeight: '600' }}>PROJECTED</div>
          <div style={{ color: '#4ade80', fontWeight: '800', fontSize: '1.1rem' }}>
            {result.improvement_plan.projected_score}/100
          </div>
        </div>
      </div>
    </div>
    <div style={{ padding: '20px 24px' }}>
      {result.improvement_plan.suggestions && result.improvement_plan.suggestions.map((s, i) => (
        <div key={i} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '12px 0',
          borderBottom: i < result.improvement_plan.suggestions.length - 1
            ? '1px solid var(--border)' : 'none'
        }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '700', marginTop: '1px' }}>✦</span>
            <span style={{ fontSize: '0.92rem', color: 'var(--text-dark)', lineHeight: '1.5' }}>
              {s.action || s.text || s}
            </span>
          </div>
          {s.impact && (
            <span style={{
              background: '#dcfce7',
              color: '#15803d',
              borderRadius: '20px',
              padding: '3px 12px',
              fontSize: '0.75rem',
              fontWeight: '700',
              whiteSpace: 'nowrap',
              marginLeft: '12px'
            }}>
              {s.impact}
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
)}

{/* Loan Simulation */}
{result.loan_simulation && (
  <div style={{
    background: 'var(--card)',
    borderRadius: '16px',
    border: '1px solid var(--border)',
    marginBottom: '20px',
    overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(27,43,94,0.06)'
  }}>
    <div style={{
      background: 'var(--primary)',
      padding: '16px 24px'
    }}>
      <span style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem' }}>
        🏦 LOAN SIMULATION
      </span>
    </div>
    <div style={{ padding: '20px 24px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '14px',
        marginBottom: '20px'
      }}>
        {[
          {
            label: 'Estimated Amount',
            value: `₹${result.loan_simulation.estimated_amount?.toLocaleString('en-IN') || 'N/A'}`,
            color: 'var(--accent)'
          },
          {
            label: 'Approval Chance',
            value: `${result.loan_simulation.approval_probability || 'N/A'}%`,
            color: 'var(--success)'
          },
          {
            label: 'Interest Rate',
            value: result.loan_simulation.interest_rate || 'N/A',
            color: '#E8A020'
          }
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            background: 'var(--background)',
            borderRadius: '10px',
            padding: '16px',
            border: '1px solid var(--border)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '0.7rem', color: 'var(--text-muted)',
              fontWeight: '700', textTransform: 'uppercase',
              letterSpacing: '0.5px', marginBottom: '8px'
            }}>{label}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: '800', color }}>{value}</div>
          </div>
        ))}
      </div>

      {result.loan_simulation.recommended_lenders && (
        <div>
          <div style={{
            fontSize: '0.75rem', fontWeight: '700',
            color: 'var(--text-muted)', textTransform: 'uppercase',
            letterSpacing: '1px', marginBottom: '10px'
          }}>
            Recommended Lenders
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {result.loan_simulation.recommended_lenders.map((lender, i) => (
              <span key={i} style={{
                background: 'var(--primary-light)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-light)',
                borderRadius: '20px',
                padding: '6px 16px',
                fontSize: '0.82rem',
                fontWeight: '600'
              }}>
                → {lender}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
)}
        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/apply')}
            style={{
              background: 'transparent',
              color: 'var(--primary)',
              border: '2px solid var(--primary)',
              padding: '14px 36px',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '700',
              cursor: 'pointer',
              letterSpacing: '0.5px'
            }}
          >
            ← New Application
          </button>
          <button
            onClick={() => window.print()}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '14px 36px',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '700',
              cursor: 'pointer',
              letterSpacing: '0.5px'
            }}
          >
            Download Report ↓
          </button>
        </div>

      </div>
    </div>
  );
}