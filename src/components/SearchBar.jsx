import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import booksData from '../data/books.json';

export default function SearchBar({ placeholder = "Search books, authors, genres...", initialValue = "" }) {
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const searchContainerRef = useRef(null);

  // Update query state if initialValue changes
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  // Handle clicking outside suggestions container to close it
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Compute suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const filtered = booksData.filter(book => 
      book.title.toLowerCase().includes(cleanQuery) ||
      book.author.toLowerCase().includes(cleanQuery) ||
      book.category.toLowerCase().includes(cleanQuery)
    ).slice(0, 5); // Limit suggestions to 5 items

    setSuggestions(filtered);
  }, [query]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      navigate(`/books?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSuggestionClick = (book) => {
    setShowSuggestions(false);
    setQuery(book.title);
    navigate(`/book/${book.id}`);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
  };

  return (
    <div className="search-bar-container" ref={searchContainerRef} style={{ position: 'relative', width: '100%' }}>
      <form onSubmit={handleSearchSubmit} className="search-form" style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder={placeholder}
          className="search-input"
          style={{
            width: '100%',
            padding: '0.65rem 2.5rem 0.65rem 1rem',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-full)',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-color)',
            fontSize: '0.95rem',
            transition: 'var(--transition-fast)'
          }}
        />
        <div style={{ position: 'absolute', right: '0.75rem', display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
          {query && (
            <button
              type="button"
              onClick={handleClear}
              style={{ padding: '0.2rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center' }}
            >
              <X size={16} />
            </button>
          )}
          <button
            type="submit"
            style={{ padding: '0.2rem', color: 'var(--primary-color)', display: 'flex', alignItems: 'center' }}
          >
            <Search size={18} />
          </button>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div
          className="search-suggestions animate-scale-up"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 100,
            overflow: 'hidden'
          }}
        >
          {suggestions.map((book) => (
            <div
              key={book.id}
              onClick={() => handleSuggestionClick(book)}
              className="suggestion-item"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
                borderBottom: '1px solid var(--border-color)'
              }}
            >
              {/* Cover fallback or small image */}
              <div 
                style={{
                  width: '32px',
                  height: '45px',
                  borderRadius: '3px',
                  backgroundColor: 'var(--primary-color)',
                  color: 'white',
                  fontSize: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  flexShrink: 0,
                  overflow: 'hidden'
                }}
              >
                {/* Visual Fallback representation */}
                <div style={{
                  padding: '2px',
                  lineHeight: 1.1,
                  background: `linear-gradient(135deg, var(--primary-color), var(--secondary-color))`
                }}>
                  {book.title.substring(0, 3).toUpperCase()}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-color)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {book.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  by {book.author} • <span style={{ color: 'var(--primary-color)' }}>{book.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <style>{`
        .search-input:focus {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px var(--primary-light);
        }
        .suggestion-item:hover {
          background-color: var(--primary-light);
        }
        .suggestion-item:last-child {
          border-bottom: none;
        }
      `}</style>
    </div>
  );
}
