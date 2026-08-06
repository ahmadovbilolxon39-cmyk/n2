import React from 'react';
import { Tag, Copy, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function DiscountBanner() {
  const { showToast } = useShop();
  const couponCode = "DEVPAGE20";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(couponCode);
    showToast(`Coupon code "${couponCode}" copied to clipboard!`, 'success');
  };

  return (
    <section className="discount-banner-section section-padding">
      <div className="container">
        <div className="discount-banner-card">
          <div className="banner-visual-elements">
            <Sparkles className="sparkle sparkle-1" size={24} />
            <Sparkles className="sparkle sparkle-2" size={32} />
          </div>
          
          <div className="banner-content">
            <span className="banner-badge">
              <Tag size={12} />
              Limited Time Offer
            </span>
            <h2 className="banner-title">Enhance Your Tech Skills</h2>
            <p className="banner-description">
              Get an extra <strong className="highlight">20% off</strong> on all Web Development and Artificial Intelligence books. Free shipping on orders over $50!
            </p>
          </div>

          <div className="banner-action-coupon">
            <div className="coupon-box" onClick={handleCopyCode} title="Click to copy coupon code">
              <span className="coupon-label">Coupon Code</span>
              <div className="coupon-code-wrapper">
                <code className="coupon-code">{couponCode}</code>
                <Copy size={16} className="copy-icon" />
              </div>
            </div>
            <p className="coupon-hint">Click code to copy & apply at checkout</p>
          </div>
        </div>
      </div>
    </section>
  );
}
