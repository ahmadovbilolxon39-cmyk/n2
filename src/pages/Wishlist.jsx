import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import Rating from '../components/Rating';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, moveToCart } = useShop();

  // Draw custom cover as fallback
  const renderCover = (book) => {
    const gradients = [
      'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
      'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
      'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
      'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    ];
    const gradient = gradients[book.id % gradients.length];
    
    return (
      <div 
        style={{
          width: '100%',
          height: '100%',
          background: gradient,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1rem',
          color: '#ffffff',
          borderRadius: 'var(--border-radius-sm)',
          boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <span style={{ fontSize: '0.6rem', fontWeight: 700, opacity: 0.85, textTransform: 'uppercase' }}>
          {book.category}
        </span>
        <h4 style={{ fontSize: '0.9rem', fontWeight: 800, lineHeight: 1.3, margin: 'auto 0', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {book.title}
        </h4>
        <div style={{ fontSize: '0.7rem', opacity: 0.9 }}>
          {book.author}
        </div>
      </div>
    );
  };

  return (
    <div className="wishlist-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      <Breadcrumb paths={[{ name: 'Wishlist', url: '/wishlist' }]} />

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>My Wishlist</h1>

      {wishlist.length > 0 ? (
        <div 
          className="wishlist-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {wishlist.map((book) => (
            <div 
              key={book.id} 
              className="wishlist-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                padding: '1.25rem',
                display: 'flex',
                gap: '1.25rem',
                position: 'relative',
                boxShadow: 'var(--shadow-sm)',
                transition: 'var(--transition-normal)'
              }}
            >
              {/* Cover wrapper */}
              <div 
                style={{
                  width: '90px',
                  height: '130px',
                  borderRadius: 'var(--border-radius-sm)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {book.image && !book.image.startsWith('/placeholder') ? (
                  <img src={book.image} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  renderCover(book)
                )}
              </div>

              {/* Text content details */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem', minWidth: 0 }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--primary-color)', textTransform: 'uppercase' }}>
                  {book.category}
                </span>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  <Link to={`/book/${book.id}`} style={{ color: 'var(--text-color)' }} onMouseOver={(e) => e.target.style.color = 'var(--primary-color)'} onMouseOut={(e) => e.target.style.color = 'var(--text-color)'}>
                    {book.title}
                  </Link>
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>by {book.author}</p>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginTop: '0.25rem' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-color)' }}>${book.price.toFixed(2)}</span>
                  {book.oldPrice > book.price && (
                    <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: 'var(--text-light)' }}>
                      ${book.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <button 
                    onClick={() => moveToCart(book.id)}
                    disabled={book.stock <= 0}
                    className="btn btn-primary"
                    style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem', flex: 1, borderRadius: 'var(--border-radius-sm)' }}
                  >
                    <ShoppingCart size={12} />
                    {book.stock <= 0 ? 'Out of Stock' : 'Move to Cart'}
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(book.id)}
                    className="btn btn-outline"
                    style={{ padding: '0.45rem', borderColor: 'var(--border-color)', color: 'var(--text-muted)', borderRadius: 'var(--border-radius-sm)' }}
                    title="Remove from Wishlist"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty Wishlist State */
        <div 
          className="empty-state-card"
          style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            border: '2px dashed var(--border-color)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--bg-card)',
            maxWidth: '500px',
            margin: '2rem auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem'
          }}
        >
          <Heart size={48} style={{ color: 'var(--text-light)' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Your Wishlist is Empty</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Browse our books library to bookmark books you are interested in. They will be saved here so you can purchase them later.
          </p>
          <Link to="/books" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Browse Books
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
      <style>{`
        .wishlist-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }
      `}</style>
    </div>
  );
}
