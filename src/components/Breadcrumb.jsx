import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ paths = [] }) {
  return (
    <nav className="breadcrumb-nav" aria-label="Breadcrumb" style={{
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '0.4rem',
      fontSize: '0.85rem',
      color: 'var(--text-muted)',
      marginBottom: '1.5rem',
      padding: '0.5rem 0'
    }}>
      <Link 
        to="/" 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.25rem', 
          color: 'var(--text-muted)',
          transition: 'var(--transition-fast)'
        }}
      >
        <Home size={14} />
        <span>Home</span>
      </Link>
      
      {paths.map((path, index) => {
        const isLast = index === paths.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight size={12} style={{ color: 'var(--text-light)', flexShrink: 0 }} />
            {isLast ? (
              <span style={{ fontWeight: 600, color: 'var(--primary-color)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '200px' }}>
                {path.name}
              </span>
            ) : (
              <Link 
                to={path.url} 
                style={{ 
                  color: 'var(--text-muted)',
                  transition: 'var(--transition-fast)'
                }}
              >
                {path.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
