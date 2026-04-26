import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>

      {/* ── HERO ── */}
      <div style={{ background: 'var(--navy)', padding: '72px 40px 64px', textAlign: 'center' }}>

        <div style={{
          display: 'inline-block',
          border: '1px solid rgba(99,179,237,0.45)',
          borderRadius: '20px', padding: '5px 18px',
          fontSize: '0.72rem', fontWeight: '700',
          color: '#90C4F4', letterSpacing: '1.5px',
          textTransform: 'uppercase', marginBottom: '22px'
        }}>
          Verifiable alternative credit infrastructure for informal workers {/* ← Fix 1 */}
        </div>

        <h1 style={{
          fontSize: '3.6rem', color: '#FFFFFF', fontWeight: '800',
          lineHeight: 1.12, letterSpacing: '-1.5px', marginBottom: '16px'
        }}>
          Credit for{' '}
          <span style={{ color: '#90C4F4' }}>Informal India</span>
          <br />No CIBIL. No Salary Slip.
        </h1>

        <p style={{
          color: '#A0B8D8', fontSize: '1.05rem',
          lineHeight: '1.75', marginBottom: '32px',
          maxWidth: '500px', margin: '0 auto 32px'
        }}>
          450 million workers deserve a fair chance.<br />
          We evaluate real financial behaviour — UPI history, bills, consistency.
        </p>

        <button
          onClick={() => navigate('/apply')}
          style={{
            background: 'var(--accent)', color: '#fff',
            border: 'none', padding: '17px 52px',
            borderRadius: '10px', fontSize: '1.05rem',
            fontWeight: '800', cursor: 'pointer',
            letterSpacing: '0.8px',
            boxShadow: '0 8px 28px rgba(59,130,246,0.4)',
            transition: 'transform 0.15s, box-shadow 0.15s'
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 36px rgba(59,130,246,0.55)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 28px rgba(59,130,246,0.4)';
          }}
        >
          EVALUATE APPLICATION →
        </button>

        {/* Stats */}
        <div style={{
          display: 'flex', justifyContent: 'center',
          gap: '56px', marginTop: '52px', flexWrap: 'wrap'
        }}>
          {[
            { num: '450M+', label: 'Informal workers in India' },
            { num: '0', label: 'CIBIL score required' },
            { num: '3 SDGs', label: 'Aligned goals' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#90C4F4' }}>{num}</div>
              <div style={{ fontSize: '0.8rem', color: '#A0B8D8', marginTop: '5px' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RAMESH CARD ── */}
      <div style={{ padding: '52px 40px 0', maxWidth: '920px', margin: '0 auto' }}>
        <div style={{
          background: 'var(--card)', borderRadius: '18px',
          border: '1px solid var(--border)',
          boxShadow: '0 4px 28px rgba(27,43,94,0.08)', overflow: 'hidden'
        }}>
          {/* Card header */}
          <div style={{
            background: 'var(--navy)', padding: '18px 28px',
            display: 'flex', alignItems: 'center', gap: '14px'
          }}>
            <div style={{
              width: '44px', height: '44px', background: 'var(--accent)',
              borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontWeight: '800', color: '#fff', fontSize: '1.1rem', flexShrink: 0
            }}>R</div>
            <div>
              <div style={{ color: '#fff', fontWeight: '700', fontSize: '1rem' }}>Ramesh's Story</div>
              <div style={{ color: '#90C4F4', fontSize: '0.78rem' }}>Street Vendor · Shirpur, Maharashtra</div>
            </div>
            <div style={{
              marginLeft: 'auto', background: '#FEE2E2',
              color: '#991B1B', borderRadius: '20px',
              padding: '5px 14px', fontSize: '0.75rem', fontWeight: '700'
            }}>Bank Rejected ✗</div>
          </div>

          {/* Mini stats */}
          <div style={{ padding: '24px 28px 0' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '14px', marginBottom: '20px'
            }}>
              {[
                { label: 'Daily UPI Earnings', value: '₹847/day', color: 'var(--accent)' },
                { label: 'Bill Payment Record', value: '5 Years ✓', color: 'var(--success)' },
                { label: 'CIBIL Score', value: 'None', color: 'var(--danger)' },
                { label: 'Salary Slip', value: 'None', color: 'var(--danger)' },
              ].map(({ label, value, color }) => (
                <div key={label} style={{
                  background: 'var(--background)', borderRadius: '10px',
                  padding: '14px 18px', border: '1px solid var(--border)'
                }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>{label}</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '800', color }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Callout */}
            <div style={{
              background: 'var(--primary-light)',
              borderLeft: '4px solid var(--accent)',
              borderRadius: '0 10px 10px 0',
              padding: '16px 20px',
              fontSize: '0.95rem', color: '#1E3A6E',
              lineHeight: '1.75', marginBottom: '28px'
            }}>
              <strong style={{ color: 'var(--accent)' }}>FairCredit changes this.</strong> Instead of CIBIL,
              we evaluate UPI history, bill payment consistency, and real transaction patterns —
              giving Ramesh and 450 million others a fair shot at credit.
            </div>
          </div>
        </div>
      </div>

      {/* ── WHO WE HELP ── */}
      <div style={{ padding: '40px 40px 0', maxWidth: '920px', margin: '0 auto' }}>
        <p style={{
          textAlign: 'center', fontSize: '0.72rem', fontWeight: '700',
          letterSpacing: '2.5px', color: 'var(--text-muted)',
          textTransform: 'uppercase', marginBottom: '20px'
        }}>Who We Help</p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '14px'
        }}>
          {[
            { emoji: '🌾', label: 'Farmers', sub: 'Agricultural workers' },
            { emoji: '🛒', label: 'Street Vendors', sub: 'Daily trade & UPI' },
            { emoji: '🛵', label: 'Gig Workers', sub: 'Zomato, Ola & more' },
            { emoji: '🔨', label: 'Daily Wage', sub: 'Construction & labour' },
          ].map(({ emoji, label, sub }) => (
            <div key={label} style={{
              background: 'var(--card)', borderRadius: '14px',
              padding: '22px 16px', border: '1px solid var(--border)',
              textAlign: 'center',
              boxShadow: '0 2px 10px rgba(27,43,94,0.05)'
            }}>
              <div style={{ fontSize: '1.9rem', marginBottom: '10px' }}>{emoji}</div>
              <div style={{ fontWeight: '700', color: 'var(--navy)', marginBottom: '4px' }}>{label}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BIAS MONITORED BADGE ── */}  {/* ← Fix 2 */}
      <div style={{ padding: '32px 40px 0', maxWidth: '920px', margin: '0 auto' }}>
        <div style={{
          background: 'var(--card)', borderRadius: '14px',
          border: '1px solid var(--border)',
          padding: '20px 28px',
          display: 'flex', alignItems: 'center',
          gap: '16px', flexWrap: 'wrap'
        }}>
          <div style={{
            background: 'var(--primary-light)',
            border: '1px solid var(--accent-light)',
            borderRadius: '8px', padding: '8px 16px',
            fontSize: '0.82rem', fontWeight: '800',
            color: 'var(--accent)', whiteSpace: 'nowrap'
          }}>
            🔍 Bias-Monitored
          </div>
          <p style={{
            fontSize: '0.88rem', color: 'var(--text-muted)',
            lineHeight: '1.6', margin: 0
          }}>
            Every credit decision is actively monitored for bias across gender, location,
            and income type — ensuring fair outcomes for all applicants.
          </p>
        </div>
      </div>

      {/* ── SDG FOOTER ── */}
      <div style={{
        marginTop: '48px', borderTop: '1px solid var(--border)',
        padding: '22px 40px', display: 'flex',
        justifyContent: 'center', gap: '12px',
        flexWrap: 'wrap', background: 'var(--card)'
      }}>
        {[
          { code: 'SDG 1', label: 'No Poverty', bg: '#E5243B' },
          { code: 'SDG 8', label: 'Decent Work & Growth', bg: '#A21942' },
          { code: 'SDG 10', label: 'Reduced Inequalities', bg: '#DD1367' },
        ].map(({ code, label, bg }) => (
          <div key={code} style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#F8FAFF', border: '1px solid var(--border)',
            borderRadius: '20px', padding: '7px 16px'
          }}>
            <span style={{
              background: bg, color: '#fff', borderRadius: '4px',
              padding: '2px 7px', fontSize: '0.7rem', fontWeight: '800'
            }}>{code}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>{label}</span>
          </div>
        ))}
      </div>

    </div>
  );
}   