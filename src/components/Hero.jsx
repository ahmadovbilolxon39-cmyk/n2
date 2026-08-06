import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Flame, Award } from 'lucide-react';

export default function Hero() {
  return (
    <div className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Text & CTA */}
        <div className="hero-content animate-slide-up">
          <div className="hero-badge">
            <Flame size={14} />
            <span>Special 30% discount this week!</span>
          </div>
          <h1 className="hero-title">
            Feed Your Mind, <br />
            <span className="gradient-text">Shape Your Future</span>
          </h1>
          <p className="hero-subtitle">
            Explore our curated selection of professional programming manuals, data science resources, business strategies, and psychology bestsellers. 
          </p>
          <div className="hero-actions">
            <Link to="/books" className="btn btn-primary hero-btn-explore">
              Explore Bookstore
              <ArrowRight size={18} />
            </Link>
            <Link to="/categories" className="btn btn-outline hero-btn-cat">
              Browse Categories
            </Link>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">10k+</span>
              <span className="stat-lbl">Books Sold</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">4.8★</span>
              <span className="stat-lbl">Customer Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">20+</span>
              <span className="stat-lbl">Specialized Genres</span>
            </div>
          </div>
        </div>

        {/* Right Column: Beautiful Visuals */}
        <div className="hero-visual animate-scale-up">
          <div className="blob-bg" />
          
          {/* Mock Book Covers Collage */}
          <div className="book-collage">
            {/* Book 1 */}
            <div className="collage-book book-first">
              <div className="collage-book-cover" style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}>
                <div className="book-top">Web Development</div>
                <div className="book-mid">JavaScript Bible</div>
                <div className="book-bot">Marijn H.</div>
              </div>
            </div>
            
            {/* Book 2 */}
            <div className="collage-book book-second">
              <div className="collage-book-cover" style={{ background: 'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)' }}>
                <div className="book-top">Machine Learning</div>
                <div className="book-mid">Artificial Intelligence</div>
                <div className="book-bot">Stuart Russell</div>
              </div>
            </div>

            {/* Float Card Indicator */}
            <div className="floating-bestseller-card">
              <div className="bestseller-icon-circle">
                <Award size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-color)' }}>Bestseller Weekly</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Atomic Habits</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
