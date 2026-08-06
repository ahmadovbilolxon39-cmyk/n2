import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import Breadcrumb from '../components/Breadcrumb';
import SearchBar from '../components/SearchBar';
import { Filter, X, Grid, List, RotateCcw, AlertCircle } from 'lucide-react';

export default function Books() {
  const { books, categories } = useShop();
  const location = useLocation();
  const navigate = useNavigate();

  // Extract URL parameters
  const queryParams = new URLSearchParams(location.search);
  const urlSearch = queryParams.get('search') || '';
  const urlCategory = queryParams.get('category') || '';

  // States for filters
  const [search, setSearch] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [priceRange, setPriceRange] = useState(100); // Max range
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;

  // Responsive sidebar drawer state
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    setSearch(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    setSelectedCategory(urlCategory);
    setCurrentPage(1); // Reset page on category filter
  }, [urlCategory]);

  // Extract list of unique authors and languages dynamically from book data
  const uniqueAuthors = Array.from(new Set(books.map(b => b.author)));
  const uniqueLanguages = Array.from(new Set(books.map(b => b.language)));
  
  // Find min/max price for the slider dynamically
  const maxBookPrice = Math.ceil(Math.max(...books.map(b => b.price), 100));

  // Update price range limit once books are loaded
  useEffect(() => {
    setPriceRange(maxBookPrice);
  }, [maxBookPrice]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedAuthor('');
    setSelectedLanguage('');
    setPriceRange(maxBookPrice);
    setMinRating(0);
    setSortBy('newest');
    setCurrentPage(1);
    navigate('/books');
  };

  // Filter books logic
  const filteredBooks = books.filter((book) => {
    const matchesSearch = 
      !search ||
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = 
      !selectedCategory || 
      book.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesAuthor = 
      !selectedAuthor || 
      book.author === selectedAuthor;

    const matchesLanguage = 
      !selectedLanguage || 
      book.language === selectedLanguage;

    const matchesPrice = 
      book.price <= priceRange;

    const matchesRating = 
      book.rating >= minRating;

    return matchesSearch && matchesCategory && matchesAuthor && matchesLanguage && matchesPrice && matchesRating;
  });

  // Sorting logic
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'oldest':
        return new Date(a.publishDate) - new Date(b.publishDate);
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'bestselling':
        return b.reviews - a.reviews;
      case 'highest-rated':
        return b.rating - a.rating;
      case 'newest':
      default:
        return new Date(b.publishDate) - new Date(a.publishDate);
    }
  });

  // Calculate paginated books
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = sortedBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(sortedBooks.length / booksPerPage);

  // Scroll to top of list on page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  return (
    <div className="books-page container section-padding" style={{ marginTop: '80px' }}>
      {/* Breadcrumb */}
      <Breadcrumb paths={[{ name: 'Books', url: '/books' }]} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Explore Books</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Showing {indexOfFirstBook + 1}-{Math.min(indexOfLastBook, sortedBooks.length)} of {sortedBooks.length} results</p>
        </div>

        {/* Mobile controls & Desktop Sorting */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button 
            onClick={() => setShowMobileFilters(true)}
            className="btn btn-outline mobile-filter-btn"
            style={{ display: 'none', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
          >
            <Filter size={16} />
            Filters
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-color)',
                fontSize: '0.9rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="newest">Newest Releases</option>
              <option value="oldest">Oldest Releases</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="bestselling">Best Selling (Popularity)</option>
              <option value="highest-rated">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="books-layout-split" style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem' }}>
        {/* Left Filter Sidebar - Desktop */}
        <aside className="filters-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Filter Tools</h3>
            <button 
              onClick={handleResetFilters}
              style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 600 }}
            >
              <RotateCcw size={12} />
              Reset
            </button>
          </div>

          {/* Search box inside filter sidebar */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Keyword Search</span>
            <SearchBar placeholder="Search keywords..." initialValue={search} />
          </div>

          {/* Category List */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Categories</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '180px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              <button
                onClick={() => setSelectedCategory('')}
                style={{ textAlign: 'left', fontSize: '0.9rem', padding: '0.25rem 0.5rem', borderRadius: '4px', backgroundColor: !selectedCategory ? 'var(--primary-light)' : 'transparent', color: !selectedCategory ? 'var(--primary-color)' : 'var(--text-color)', fontWeight: !selectedCategory ? 600 : 400 }}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  style={{ textAlign: 'left', fontSize: '0.9rem', padding: '0.25rem 0.5rem', borderRadius: '4px', backgroundColor: selectedCategory.toLowerCase() === cat.name.toLowerCase() ? 'var(--primary-light)' : 'transparent', color: selectedCategory.toLowerCase() === cat.name.toLowerCase() ? 'var(--primary-color)' : 'var(--text-color)', fontWeight: selectedCategory.toLowerCase() === cat.name.toLowerCase() ? 600 : 400 }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Author Selector */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Author</label>
            <select
              value={selectedAuthor}
              onChange={(e) => setSelectedAuthor(e.target.value)}
              className="form-input"
              style={{ padding: '0.5rem' }}
            >
              <option value="">All Authors</option>
              {uniqueAuthors.map((author, i) => (
                <option key={i} value={author}>{author}</option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Language</label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="form-input"
              style={{ padding: '0.5rem' }}
            >
              <option value="">All Languages</option>
              {uniqueLanguages.map((lang, i) => (
                <option key={i} value={lang}>{lang}</option>
              ))}
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Max Price</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-color)' }}>${priceRange.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="5"
              max={maxBookPrice}
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary-color)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
              <span>$5.00</span>
              <span>${maxBookPrice}.00</span>
            </div>
          </div>

          {/* Rating Dropdown */}
          <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Minimum Rating</label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="form-input"
              style={{ padding: '0.5rem' }}
            >
              <option value="0">All Ratings</option>
              <option value="4.7">4.7 ★ & above</option>
              <option value="4.5">4.5 ★ & above</option>
              <option value="4">4.0 ★ & above</option>
              <option value="3">3.0 ★ & above</option>
            </select>
          </div>
        </aside>

        {/* Right Books List Grid */}
        <main className="books-list-content">
          {currentBooks.length > 0 ? (
            <>
              <div className="grid-container">
                {currentBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            /* Empty State */
            <div 
              className="empty-state-card animate-fade-in"
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                border: '2px dashed var(--border-color)',
                borderRadius: 'var(--border-radius)',
                backgroundColor: 'var(--bg-card)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <AlertCircle size={48} style={{ color: 'var(--primary-color)' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No Books Match Your Criteria</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '400px' }}>
                We couldn't find any books matching your current search parameters. Try clearing some filters or searching for something else.
              </p>
              <button 
                onClick={handleResetFilters}
                className="btn btn-primary"
                style={{ marginTop: '0.5rem' }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Drawer Slide-in - Filters */}
      {showMobileFilters && (
        <div 
          className="mobile-filters-backdrop"
          onClick={() => setShowMobileFilters(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.2s ease'
          }}
        >
          <div 
            className="mobile-filters-drawer"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '300px',
              height: '100%',
              backgroundColor: 'var(--bg-card)',
              padding: '1.5rem',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-xl)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'drawer-slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Filters</h3>
              <button onClick={() => setShowMobileFilters(false)} style={{ color: 'var(--text-color)' }}>
                <X size={20} />
              </button>
            </div>

            {/* Mobile Sidebar filters content (reused copy) */}
            <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
              <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Keywords</span>
              <SearchBar placeholder="Search keywords..." initialValue={search} />
            </div>

            <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
              <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Categories</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="form-input"
                style={{ padding: '0.5rem' }}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Author</label>
              <select
                value={selectedAuthor}
                onChange={(e) => setSelectedAuthor(e.target.value)}
                className="form-input"
                style={{ padding: '0.5rem' }}
              >
                <option value="">All Authors</option>
                {uniqueAuthors.map((author, i) => (
                  <option key={i} value={author}>{author}</option>
                ))}
              </select>
            </div>

            <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Language</label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="form-input"
                style={{ padding: '0.5rem' }}
              >
                <option value="">All Languages</option>
                {uniqueLanguages.map((lang, i) => (
                  <option key={i} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <div className="filter-group-widget" style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Max Price</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary-color)' }}>${priceRange.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="5"
                max={maxBookPrice}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary-color)' }}
              />
            </div>

            <div className="filter-group-widget" style={{ marginBottom: '2rem' }}>
              <label className="form-label" style={{ fontWeight: 600, fontSize: '0.85rem' }}>Minimum Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="form-input"
                style={{ padding: '0.5rem' }}
              >
                <option value="0">All Ratings</option>
                <option value="4.7">4.7 ★ & above</option>
                <option value="4.5">4.5 ★ & above</option>
                <option value="4">4.0 ★ & above</option>
                <option value="3">3.0 ★ & above</option>
              </select>
            </div>

            <button
              onClick={() => {
                handleResetFilters();
                setShowMobileFilters(false);
              }}
              className="btn btn-outline"
              style={{ width: '100%', marginTop: 'auto', gap: '0.5rem' }}
            >
              <RotateCcw size={16} />
              Reset All Filters
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes drawer-slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @media (max-width: 768px) {
          .books-layout-split {
            grid-template-columns: 1fr !important;
          }
          .filters-sidebar {
            display: none !important;
          }
          .mobile-filter-btn {
            display: flex !important;
            align-items: center;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
