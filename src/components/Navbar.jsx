import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, Sun, Moon, Menu, X, BookOpen, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import SearchBar from './SearchBar';

export default function Navbar() {
  const { cart, wishlist, theme, toggleTheme } = useShop();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on page navigate
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle sticky class on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <BookOpen size={28} className="logo-icon" />
          <span>Page<span className="logo-accent">Turn</span></span>
        </Link>

        {/* Search Bar - hidden on mobile, visible on desktop navbar */}
        <div className="navbar-search-wrapper">
          <SearchBar />
        </div>

        {/* Navigation Links - Desktop */}
        <ul className="navbar-links">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
          <li><NavLink to="/books" className={({ isActive }) => isActive ? "active" : ""}>Books</NavLink></li>
          <li><NavLink to="/categories" className={({ isActive }) => isActive ? "active" : ""}>Categories</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink></li>
        </ul>

        {/* Actions - Cart, Wishlist, Theme, Login */}
        <div className="navbar-actions">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="action-btn theme-toggle" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" className="action-btn wishlist-icon" aria-label="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="action-badge">{wishlist.length}</span>}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="action-btn cart-icon" aria-label="Cart">
            <ShoppingCart size={20} />
            {totalCartItems > 0 && <span className="action-badge">{totalCartItems}</span>}
          </Link>

          {/* User/Login */}
          <Link to="/login" className="action-btn login-btn" aria-label="User Account">
            <User size={20} />
          </Link>

          {/* Hamburger Menu - Mobile */}
          <button onClick={() => setIsOpen(!isOpen)} className="action-btn mobile-menu-toggle" aria-label="Toggle navigation menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        <div className="mobile-search">
          <SearchBar />
        </div>
        <ul className="mobile-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/books">Books</Link></li>
          <li><Link to="/categories">Categories</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/wishlist">Wishlist ({wishlist.length})</Link></li>
          <li><Link to="/cart">Cart ({totalCartItems})</Link></li>
          <li><Link to="/login">Login / Register</Link></li>
        </ul>
      </div>
    </nav>
  );
}
