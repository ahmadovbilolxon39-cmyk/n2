import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import Hero from '../components/Hero';
import BestSeller from '../components/BestSeller';
import Categories from '../components/Categories';
import DiscountBanner from '../components/DiscountBanner';
import Newsletter from '../components/Newsletter';
import Rating from '../components/Rating';
import { ArrowUp, BookOpen, Quote, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { authors } = useShop();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Track scroll position to show/hide "Back to Top"
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const customerReviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Senior Software Engineer",
      rating: 5,
      comment: "Excellent selection of tech books. The delivery was super fast, and the packaging was robust. Finding specific web-development volumes was a breeze!",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "David K. Vance",
      role: "Full Stack Developer",
      rating: 5,
      comment: "Eloquently structured website! The dark mode is extremely soothing for late-night book searches. The coupon codes saved me over $20 on reference material.",
      avatar: "DK"
    },
    {
      id: 3,
      name: "Elena Rostova",
      role: "CS Student",
      rating: 4.8,
      comment: "Great customer service response. I entered the wrong shipping address, but they fixed it immediately via their chat system. Excellent bookstore overall.",
      avatar: "ER"
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Banner Section */}
      <Hero />

      {/* Popular Categories Shortcut Section */}
      <Categories limit={6} />

      {/* New Arrivals Section */}
      <BestSeller 
        title="New Arrivals" 
        subtitle="Fresh off the press" 
        limit={4} 
        filterType="new-arrivals" 
      />

      {/* Promo Discount Banner */}
      <DiscountBanner />

      {/* Best Sellers Section */}
      <BestSeller 
        title="Best Sellers" 
        subtitle="Highly rated by our readers" 
        limit={4} 
        filterType="bestsellers" 
      />

      {/* Featured Authors Section */}
      <section className="authors-section section-padding" style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <span className="section-tagline">Literary Masters</span>
              <h2 className="section-title">Featured Authors</h2>
              <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>Meet the brilliant minds writing the manuals, guides, and stories shaping modern industry standards.</p>
            </div>
          </div>

          <div className="authors-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2rem' }}>
            {authors.map((author) => (
              <div 
                key={author.id} 
                className="author-card"
                style={{
                  background: 'var(--bg-color)',
                  borderRadius: 'var(--border-radius)',
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'var(--transition-normal)'
                }}
              >
                <div 
                  className="author-avatar-fallback"
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                    color: 'white',
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto',
                    boxShadow: 'var(--shadow-md)'
                  }}
                >
                  {author.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.25rem' }}>{author.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  {author.booksCount} published books
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {author.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="reviews-section section-padding">
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
              <span className="section-tagline">Reader Testimonials</span>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>
          </div>

          <div className="reviews-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
            {customerReviews.map((review) => (
              <div 
                key={review.id} 
                className="review-card"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  padding: '2rem',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  transition: 'var(--transition-normal)'
                }}
              >
                <Quote 
                  size={40} 
                  style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    color: 'var(--primary-light)',
                    opacity: 0.3
                  }} 
                />
                
                <Rating value={review.rating} size={16} />
                
                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--text-color)',
                  lineHeight: 1.6,
                  fontStyle: 'italic',
                  flex: 1
                }}>
                  "{review.comment}"
                </p>

                <div className="reviewer-info" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-color)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {review.avatar}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{review.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Sub Form */}
      <Newsletter />

      {/* Back to Top Button widget */}
      {showBackToTop && (
        <button 
          onClick={scrollToTop} 
          className="back-to-top-btn" 
          aria-label="Back to Top"
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '24px',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-lg)',
            cursor: 'pointer',
            zIndex: 999,
            transition: 'var(--transition-fast)',
            animation: 'toast-slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
            e.currentTarget.style.transform = 'translateY(-4px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary-color)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <ArrowUp size={20} />
        </button>
      )}
      
      <style>{`
        .author-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }
        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-color);
        }
      `}</style>
    </div>
  );
}
