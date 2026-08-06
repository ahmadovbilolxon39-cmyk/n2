import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import { CategoryIcon } from '../components/Categories';
import { Search, Info } from 'lucide-react';

export default function Categories() {
  const { categories } = useShop();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter categories based on search input
  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="categories-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      {/* Breadcrumb */}
      <Breadcrumb paths={[{ name: 'Categories', url: '/categories' }]} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Book Categories</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Browse books by specialized technical and creative genres.</p>
        </div>
        
        {/* Local Search input for categories */}
        <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.65rem 1rem 0.65rem 2.5rem',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-full)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-color)',
              fontSize: '0.9rem'
            }}
          />
          <Search 
            size={18} 
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-light)'
            }} 
          />
        </div>
      </div>

      {filteredCategories.length > 0 ? (
        <div 
          className="categories-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {filteredCategories.map((category) => (
            <Link 
              key={category.id} 
              to={`/books?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'var(--transition-normal)'
              }}
            >
              <div 
                className="category-icon-wrapper"
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                <CategoryIcon name={category.icon} size={28} />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>{category.name}</h3>
              <span className="badge badge-primary">{category.count} Books Available</span>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div 
          style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            border: '2px dashed var(--border-color)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--bg-card)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            maxWidth: '500px',
            margin: '0 auto'
          }}
        >
          <Info size={40} style={{ color: 'var(--text-light)' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>No Categories Found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We couldn't find any category matching "{searchTerm}". Try checking your spelling or clearing the search.</p>
          <button onClick={() => setSearchTerm('')} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Clear Search</button>
        </div>
      )}
      
      <style>{`
        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--primary-color);
        }
        .category-card:hover .category-icon-wrapper {
          background-color: var(--primary-color);
          color: var(--white);
          transform: scale(1.1) rotate(5deg);
        }
      `}</style>
    </div>
  );
}
