import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import BookCard from './BookCard';

export default function BestSeller({ title = "Best Sellers", subtitle = "Most Popular Choices", limit = 4, filterType = "bestsellers" }) {
  const { books } = useShop();

  // Filter logic based on request type
  const getFilteredBooks = () => {
    if (filterType === "new-arrivals") {
      // Sort by publishDate descending
      return [...books]
        .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
        .slice(0, limit);
    }
    
    // Default bestsellers: sorted by rating and review count
    return [...books]
      .sort((a, b) => {
        if (b.rating === a.rating) {
          return b.reviews - a.reviews;
        }
        return b.rating - a.rating;
      })
      .slice(0, limit);
  };

  const displayedBooks = getFilteredBooks();

  return (
    <section className="bestsellers-section section-padding">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tagline">{subtitle}</span>
            <h2 className="section-title">{title}</h2>
          </div>
          <Link to="/books" className="btn-text-link">
            Explore All Books &rarr;
          </Link>
        </div>

        <div className="grid-container">
          {displayedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
