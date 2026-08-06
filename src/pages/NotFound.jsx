import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div 
      className="not-found-page container section-padding animate-fade-in" 
      style={{ 
        marginTop: '80px', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        minHeight: '65vh',
        textAlign: 'center',
        gap: '1.25rem'
      }}
    >
      <div 
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: 'var(--danger-light)',
          color: 'var(--danger-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-md)'
        }}
      >
        <AlertTriangle size={36} />
      </div>
      
      <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-color)', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Page Not Found</h2>
      
      <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '450px' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <Link 
        to="/" 
        className="btn btn-primary"
        style={{ padding: '0.8rem 1.5rem', gap: '0.5rem', marginTop: '1rem' }}
      >
        <ArrowLeft size={18} />
        Back to Home
      </Link>
    </div>
  );
}
