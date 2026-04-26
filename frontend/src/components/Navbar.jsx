import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav style={{
      background: 'var(--navy)',
      padding: '0 48px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <span onClick={() => navigate('/')} style={{
        fontSize: '1.35rem', fontWeight: '800', color: '#FFFFFF',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '9px'
      }}>
        <span style={{
          background: 'var(--accent)', color: '#fff',
          borderRadius: '6px', padding: '2px 8px',
          fontSize: '0.9rem', fontWeight: '800'
        }}>FC</span>
        FairCredit
      </span>

      <span style={{ fontSize: '0.72rem', color: '#90C4F4', fontWeight: '600', letterSpacing: '0.5px' }}>
        Google Solution Challenge 2026
      </span>

      <div style={{ display: 'flex', gap: '8px' }}>
        {[{ label: 'Home', path: '/' }, { label: 'Lenders', path: '/lender' },{ label: 'Apply Now', path: '/apply' }].map(({ label, path }) => (
          <button key={path} onClick={() => navigate(path)} style={{
            background: location.pathname === path ? 'var(--accent)' : 'rgba(255,255,255,0.08)',
            color: '#fff',
            border: location.pathname === path ? 'none' : '1px solid rgba(255,255,255,0.18)',
            padding: '8px 20px', borderRadius: '7px',
            cursor: 'pointer', fontWeight: '700', fontSize: '0.88rem'
          }}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}