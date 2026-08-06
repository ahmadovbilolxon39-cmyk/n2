import React from 'react';

// Loading Spinner for pages
export function LoadingSpinner() {
  return (
    <div className="spinner-container" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      width: '100%'
    }}>
      <div className="spinner" style={{
        width: '50px',
        height: '50px',
        border: '4px solid var(--border-color)',
        borderTop: '4px solid var(--primary-color)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Skeleton loading state for cards
export function SkeletonCard() {
  return (
    <div className="skeleton-card" style={{
      background: 'var(--bg-card)',
      borderRadius: 'var(--border-radius)',
      padding: '1rem',
      border: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      height: '380px'
    }}>
      <div className="skeleton" style={{ width: '100%', height: '200px', borderRadius: 'var(--border-radius-sm)' }} />
      <div className="skeleton" style={{ width: '40%', height: '14px' }} />
      <div className="skeleton" style={{ width: '85%', height: '20px' }} />
      <div className="skeleton" style={{ width: '60%', height: '14px' }} />
      <div className="skeleton" style={{ width: '50%', height: '18px' }} />
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <div className="skeleton" style={{ flex: 1, height: '38px', borderRadius: 'var(--border-radius-sm)' }} />
        <div className="skeleton" style={{ width: '38px', height: '38px', borderRadius: 'var(--border-radius-sm)' }} />
      </div>
    </div>
  );
}

// Loading Skeleton Grid
export default function Loading({ count = 4 }) {
  return (
    <div className="grid-container animate-fade-in">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}
