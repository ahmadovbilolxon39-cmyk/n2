import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Rating from '../components/Rating';
import BookCard from '../components/BookCard';
import Breadcrumb from '../components/Breadcrumb';
import { ShoppingCart, Heart, Plus, Minus, Check, Calendar, BookOpen, Layers, ShieldAlert, Award } from 'lucide-react';

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, addToCart, addToWishlist, removeFromWishlist, wishlist } = useShop();

  // Find book by ID
  const book = books.find((b) => b.id === Number(id));

  // Quantity selector state
  const [quantity, setQuantity] = useState(1);

  // Scroll to top when book ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setQuantity(1); // Reset qty
  }, [id]);

  if (!book) {
    return (
      <div className="container section-padding" style={{ marginTop: '80px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Book Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The book you are looking for does not exist or has been removed.</p>
        <Link to="/books" className="btn btn-primary">Back to Bookstore</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some((item) => item.id === book.id);
  
  // Find related books (same category, excluding current book)
  const relatedBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  const handleQtyChange = (val) => {
    const newQty = quantity + val;
    if (newQty >= 1 && newQty <= book.stock) {
      setQuantity(newQty);
    }
  };

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist(book.id);
    }
  };

  // Fallback cover rendering
  const renderCover = () => {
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
          minHeight: '380px',
          background: gradient,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2.5rem 2rem',
          color: '#ffffff',
          borderRadius: 'var(--border-radius)',
          boxShadow: 'inset 0 0 40px rgba(0, 0, 0, 0.3), var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <span style={{ fontSize: '0.85rem', fontWeight: 700, opacity: 0.85, textTransform: 'uppercase', letterSpacing: '1px' }}>
          {book.category}
        </span>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.35, margin: 'auto 0', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
          {book.title}
        </h2>
        <div style={{ fontSize: '1rem', fontWeight: 500, opacity: 0.9 }}>
          by {book.author}
        </div>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '25px',
          height: '100%',
          background: 'linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.05) 100%)',
          borderRight: '1px solid rgba(0,0,0,0.1)'
        }} />
      </div>
    );
  };

  // Mock Reviews
  const mockReviewsList = [
    { id: 1, name: "Marcus Aurelius", date: "2026-05-12", rating: 5, comment: "An absolutely necessary text for anyone seeking mastery in this field. Explains complex concepts with total clarity and elegance." },
    { id: 2, name: "Jessica Smith", date: "2026-06-02", rating: 4, comment: "Extremely informative and well-organized. Some code exercises could be updated, but the conceptual explanations are timeless." }
  ];

  return (
    <div className="book-details-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      {/* Breadcrumbs */}
      <Breadcrumb 
        paths={[
          { name: 'Books', url: '/books' },
          { name: book.title, url: `/book/${book.id}` }
        ]} 
      />

      {/* Main book details section */}
      <div 
        className="details-layout-container"
        style={{
          display: 'grid',
          gridTemplateColumns: '380px 1fr',
          gap: '3rem',
          marginBottom: '4rem'
        }}
      >
        {/* Left Column: Image Cover */}
        <div className="details-cover-container" style={{ position: 'relative' }}>
          <div 
            style={{
              borderRadius: 'var(--border-radius)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              backgroundColor: 'var(--bg-card)',
              height: '520px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: book.image && !book.image.startsWith('/placeholder') ? '0' : '1rem'
            }}
          >
            {book.image && !book.image.startsWith('/placeholder') ? (
              <img 
                src={book.image} 
                alt={book.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML = '';
                  // Render fallback inside parent
                  const root = document.createElement('div');
                  root.style.width = '100%';
                  root.style.height = '100%';
                  e.target.parentNode.appendChild(root);
                }}
              />
            ) : (
              renderCover()
            )}
          </div>

          {book.discount > 0 && (
            <span 
              className="badge badge-accent"
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                fontSize: '0.85rem',
                padding: '0.5rem 1rem',
                boxShadow: 'var(--shadow-md)',
                zIndex: 10
              }}
            >
              {book.discount}% DISCOUNT
            </span>
          )}
        </div>

        {/* Right Column: Title & Booking Details */}
        <div className="details-text-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <span className="badge badge-primary" style={{ fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{book.category}</span>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.25, color: 'var(--text-color)', marginBottom: '0.5rem' }}>{book.title}</h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 500 }}>by <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{book.author}</span></p>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <Rating value={book.rating} size={18} />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>•</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{book.reviews} customer reviews</span>
          </div>

          {/* Pricing Box */}
          <div 
            className="details-pricing-box"
            style={{
              padding: '1.25rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem'
            }}
          >
            <div>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-color)' }}>${book.price.toFixed(2)}</span>
              {book.oldPrice > book.price && (
                <span style={{ fontSize: '1.1rem', textDecoration: 'line-through', color: 'var(--text-light)', marginLeft: '0.75rem' }}>
                  ${book.oldPrice.toFixed(2)}
                </span>
              )}
            </div>
            {book.stock > 0 ? (
              <span className="badge badge-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Check size={12} />
                In Stock ({book.stock} left)
              </span>
            ) : (
              <span className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <ShieldAlert size={12} />
                Out of Stock
              </span>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Book Description</h3>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>{book.description}</p>
          </div>

          {/* Quantity and CTA Buttons */}
          {book.stock > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Quantity</span>
                <div 
                  className="qty-selector"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--border-radius-sm)',
                    backgroundColor: 'var(--bg-card)',
                    overflow: 'hidden'
                  }}
                >
                  <button onClick={() => handleQtyChange(-1)} style={{ padding: '0.6rem 0.85rem', color: 'var(--text-color)' }}>
                    <Minus size={14} />
                  </button>
                  <span style={{ width: '40px', textAlign: 'center', fontWeight: 700, fontSize: '0.95rem' }}>{quantity}</span>
                  <button onClick={() => handleQtyChange(1)} style={{ padding: '0.6rem 0.85rem', color: 'var(--text-color)' }}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flex: 1, alignSelf: 'flex-end' }}>
                <button 
                  onClick={() => addToCart(book.id, quantity)}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '0.85rem 1.5rem' }}
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                <button 
                  onClick={handleWishlistToggle}
                  className={`btn btn-outline ${isWishlisted ? 'active' : ''}`}
                  style={{
                    padding: '0.85rem',
                    color: isWishlisted ? 'var(--danger-color)' : 'var(--text-muted)',
                    borderColor: isWishlisted ? 'var(--danger-color)' : 'var(--border-color)'
                  }}
                  title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <Heart size={18} fill={isWishlisted ? "var(--danger-color)" : "transparent"} />
                </button>
              </div>
            </div>
          )}

          {/* Book Metadata Grid specifications */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              marginTop: '1.5rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1.5rem'
            }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Layers size={16} style={{ color: 'var(--primary-color)' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>ISBN</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{book.isbn}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <BookOpen size={16} style={{ color: 'var(--primary-color)' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Pages</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{book.pages} pages</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Calendar size={16} style={{ color: 'var(--primary-color)' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Published</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{book.publishDate}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <Award size={16} style={{ color: 'var(--primary-color)' }} />
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Publisher</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{book.publisher}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Block */}
      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem', marginBottom: '4rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Customer Reviews</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {mockReviewsList.map((review) => (
            <div 
              key={review.id} 
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius)',
                padding: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{review.name}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Reviewed on {review.date}</span>
                </div>
                <Rating value={review.rating} size={14} />
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{review.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <div>
              <span className="section-tagline">Similar Reads</span>
              <h2 className="section-title">Related Books</h2>
            </div>
          </div>
          <div className="grid-container">
            {relatedBooks.map((relatedBook) => (
              <BookCard key={relatedBook.id} book={relatedBook} />
            ))}
          </div>
        </section>
      )}
      
      <style>{`
        @media (max-width: 1024px) {
          .details-layout-container {
            grid-template-columns: 1.2fr 1.8fr !important;
            gap: 2rem !important;
          }
          .details-cover-container div {
            height: 420px !important;
          }
        }
        
        @media (max-width: 768px) {
          .details-layout-container {
            grid-template-columns: 1fr !important;
          }
          .details-cover-container div {
            height: 380px !important;
            max-width: 280px;
            margin: 0 auto;
          }
        }
      `}</style>
    </div>
  );
}
