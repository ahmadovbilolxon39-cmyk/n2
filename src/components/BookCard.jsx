import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import Rating from './Rating';

export default function BookCard({ book }) {
  const { addToCart, addToWishlist, removeFromWishlist, wishlist } = useShop();

  const isWishlisted = wishlist.some((item) => item.id === book.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    if (isWishlisted) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book.id);
    }
  };

  // Helper to draw a beautiful fall-back cover if the image doesn't load or is a placeholder
  const renderCover = () => {
    const gradients = [
      'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', // Programming/Web
      'linear-gradient(135deg, #f12711 0%, #f5af19 100%)', // Business/Finance
      'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', // Self Development
      'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)', // AI/CS
      'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)', // Novels/Art
      'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', // Cyber Security
    ];
    
    // Hash function to get index based on book ID
    const gradient = gradients[book.id % gradients.length];

    return (
      <div 
        className="fallback-cover" 
        style={{
          width: '100%',
          height: '100%',
          background: gradient,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.25rem',
          color: '#ffffff',
          borderRadius: 'var(--border-radius-sm)',
          boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.25)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ fontSize: '0.7rem', fontWeight: 700, opacity: 0.85, textTransform: 'uppercase', letterSpacing: '1px' }}>
          {book.category}
        </div>
        <div style={{ fontSize: '1.05rem', fontWeight: 800, lineHeight: 1.35, margin: 'auto 0', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {book.title}
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: 500, opacity: 0.9 }}>
          {book.author}
        </div>
        {/* Book spine simulation overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '15px',
          height: '100%',
          background: 'linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.05) 100%)',
          borderRight: '1px solid rgba(0,0,0,0.1)'
        }} />
      </div>
    );
  };

  return (
    <div className="book-card animate-fade-in">
      <div className="book-card-image-wrapper">
        <Link to={`/book/${book.id}`} className="book-card-link">
          {/* Lazy loading images or falling back */}
          {book.image && !book.image.startsWith('/placeholder') ? (
            <img 
              src={book.image} 
              alt={book.title} 
              loading="lazy" 
              className="book-card-img"
              onError={(e) => {
                // If image fails, replace parent with the fallback cover
                e.target.style.display = 'none';
                e.target.parentNode.classList.add('use-fallback');
              }}
            />
          ) : (
            renderCover()
          )}
          <div className="fallback-container-inner" style={{ display: 'none', height: '100%', width: '100%' }}>
            {renderCover()}
          </div>
        </Link>

        {/* Discount Badge */}
        {book.discount > 0 && (
          <span className="book-card-discount-badge">
            {book.discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlistClick}
          className={`book-card-wishlist-btn ${isWishlisted ? 'active' : ''}`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={18} fill={isWishlisted ? "var(--danger-color)" : "transparent"} color={isWishlisted ? "var(--danger-color)" : "currentColor"} />
        </button>

        {/* Quick View Button overlay on hover */}
        <div className="book-card-overlay">
          <Link to={`/book/${book.id}`} className="btn-quick-view" title="View Details">
            <Eye size={20} />
          </Link>
        </div>
      </div>

      <div className="book-card-details">
        <span className="book-card-category">{book.category}</span>
        <h3 className="book-card-title">
          <Link to={`/book/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="book-card-author">by {book.author}</p>
        
        <div className="book-card-rating">
          <Rating value={book.rating} size={14} />
          <span className="book-card-reviews">({book.reviews})</span>
        </div>

        <div className="book-card-footer">
          <div className="book-card-pricing">
            <span className="book-card-price">${book.price.toFixed(2)}</span>
            {book.oldPrice > book.price && (
              <span className="book-card-old-price">${book.oldPrice.toFixed(2)}</span>
            )}
          </div>
          
          <button 
            onClick={() => addToCart(book.id, 1)}
            disabled={book.stock <= 0}
            className="book-card-cart-btn"
            title={book.stock <= 0 ? "Out of Stock" : "Add to Cart"}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
