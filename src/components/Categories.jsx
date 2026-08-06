import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useShop } from '../context/ShopContext';

// Helper component to render Lucide icon dynamically by string name
export function CategoryIcon({ name, size = 24, ...props }) {
  const IconComponent = Icons[name];
  if (!IconComponent) return <Icons.BookOpen size={size} {...props} />;
  return <IconComponent size={size} {...props} />;
}

export default function Categories({ limit = 6 }) {
  const { categories } = useShop();

  // Show only a limited number on Home Page
  const displayedCategories = categories.slice(0, limit);

  return (
    <section className="categories-section section-padding">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tagline">Popular Categories</span>
            <h2 className="section-title">Explore by Interest</h2>
          </div>
          <Link to="/categories" className="btn-text-link">
            View All Genres &rarr;
          </Link>
        </div>

        <div className="categories-grid">
          {displayedCategories.map((category) => (
            <Link 
              key={category.id} 
              to={`/books?category=${encodeURIComponent(category.name)}`}
              className="category-card"
            >
              <div className="category-icon-wrapper">
                <CategoryIcon name={category.icon} className="category-icon" />
              </div>
              <h3 className="category-card-name">{category.name}</h3>
              <p className="category-card-count">{category.count} Books Available</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
