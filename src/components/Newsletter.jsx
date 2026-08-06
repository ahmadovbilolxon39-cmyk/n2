import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useShop();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'danger');
      return;
    }

    // Success subscription trigger
    showToast('Subscribed successfully! Check your inbox for a 10% welcome coupon.', 'success');
    setEmail('');
  };

  return (
    <section className="newsletter-section section-padding">
      <div className="container">
        <div className="newsletter-card">
          <div className="newsletter-text-content">
            <h2 className="newsletter-title">Stay in the Loop</h2>
            <p className="newsletter-description">
              Subscribe to our newsletter to receive curated lists of recommended reads, exclusive discounts, and release updates.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="newsletter-form">
            <div className="input-group">
              <Mail className="input-icon" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="newsletter-input"
                aria-label="Email address for newsletter"
              />
            </div>
            <button type="submit" className="btn btn-primary newsletter-submit-btn">
              Subscribe
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
