import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag, Percent, Truck } from 'lucide-react';

export default function Cart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    couponCode,
    discountPercent,
    applyCoupon,
    removeCoupon,
    cartSubtotal,
    cartDiscountAmount,
    shippingFee,
    taxAmount,
    cartTotal
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const applied = applyCoupon(couponInput);
      if (applied) {
        setCouponInput('');
      }
    }
  };

  const handleCheckoutClick = () => {
    navigate('/checkout');
  };

  const renderCover = (book) => {
    const gradients = [
      'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
      'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
    ];
    return (
      <div style={{
        width: '100%', height: '100%',
        background: gradients[book.id % gradients.length],
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'white', fontSize: '10px', fontWeight: 'bold', padding: '5px', textAlign: 'center'
      }}>
        {book.title.substring(0, 5).toUpperCase()}
      </div>
    );
  };

  return (
    <div className="cart-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      <Breadcrumb paths={[{ name: 'Shopping Cart', url: '/cart' }]} />

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Shopping Cart</h1>

      {cart.length > 0 ? (
        <div className="cart-layout-split" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2.5rem', alignItems: 'start' }}>
          
          {/* Left Column: Cart Items list */}
          <div className="cart-items-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {cart.map((item) => (
              <div 
                key={item.id} 
                className="cart-item-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.25rem',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--border-radius)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {/* Book Thumbnail */}
                <div style={{ width: '70px', height: '100px', borderRadius: '4px', overflow: 'hidden', flexShrink: 0, boxShadow: 'var(--shadow-sm)' }}>
                  {item.image && !item.image.startsWith('/placeholder') ? (
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    renderCover(item)
                  )}
                </div>

                {/* Info Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--primary-color)', textTransform: 'uppercase' }}>{item.category}</span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0.15rem 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <Link to={`/book/${item.id}`} style={{ color: 'var(--text-color)' }} onMouseOver={(e) => e.target.style.color='var(--primary-color)'} onMouseOut={(e) => e.target.style.color='var(--text-color)'}>
                      {item.title}
                    </Link>
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>by {item.author}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline', marginTop: '0.25rem' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 800 }}>${item.price.toFixed(2)}</span>
                    {item.oldPrice > item.price && (
                      <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', color: 'var(--text-light)' }}>${item.oldPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                {/* Quantity adjustments */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} style={{ padding: '0.4rem 0.65rem' }}>
                      <Minus size={12} />
                    </button>
                    <span style={{ width: '30px', textAlign: 'center', fontSize: '0.9rem', fontWeight: 700 }}>{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} style={{ padding: '0.4rem 0.65rem' }}>
                      <Plus size={12} />
                    </button>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>Stock: {item.stock}</span>
                </div>

                {/* Subtotal of item & Delete Action */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem', minWidth: '80px' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800 }}>${(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    style={{ color: 'var(--text-light)', cursor: 'pointer', padding: '4px' }}
                    onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger-color)'}
                    onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-light)'}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}

            {/* Subtotal hints banner */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <Truck size={16} color="var(--primary-color)" />
              {cartSubtotal >= 50 ? (
                <span>Congrats! Your order qualifies for <strong>Free Shipping</strong>.</span>
              ) : (
                <span>Add <strong>${(50 - cartSubtotal).toFixed(2)}</strong> more to your cart to get <strong>Free Shipping</strong>!</span>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary checkout box */}
          <aside className="order-summary-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div 
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-lg)',
                padding: '2rem',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                Order Summary
              </h3>

              {/* Fee lines specs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>${cartSubtotal.toFixed(2)}</span>
                </div>

                {discountPercent > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: 'var(--accent-color)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Percent size={14} />
                      Discount ({discountPercent}%)
                    </span>
                    <span style={{ fontWeight: 600 }}>-${cartDiscountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Estimated Shipping</span>
                  <span style={{ fontWeight: 600 }}>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Sales Tax (8%)</span>
                  <span style={{ fontWeight: 600 }}>${taxAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Total line specs */}
              <div 
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '1.25rem',
                  marginBottom: '2rem'
                }}
              >
                <span>Total</span>
                <span style={{ color: 'var(--primary-color)' }}>${cartTotal.toFixed(2)}</span>
              </div>

              {/* CTA button to Proceed */}
              <button 
                onClick={handleCheckoutClick}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.9rem', gap: '0.5rem' }}
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Coupon Code Section */}
            <div 
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--border-radius-lg)',
                padding: '1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem' }}>Apply Coupon</h4>
              
              {!couponCode ? (
                <form onSubmit={handleCouponSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. DEVPAGE20)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '0.5rem 0.75rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--border-radius-sm)',
                      backgroundColor: 'var(--bg-color)',
                      color: 'var(--text-color)',
                      fontSize: '0.85rem'
                    }}
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: 'var(--border-radius-sm)' }}>
                    Apply
                  </button>
                </form>
              ) : (
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--accent-light)',
                    border: '1px solid var(--accent-color)',
                    borderRadius: 'var(--border-radius-sm)'
                  }}
                >
                  <div>
                    <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--accent-color)', fontWeight: 600, textTransform: 'uppercase' }}>Coupon Applied</span>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--accent-color)' }}>{couponCode} (-{discountPercent}%)</strong>
                  </div>
                  <button onClick={removeCoupon} style={{ color: 'var(--danger-color)', fontSize: '0.8rem', fontWeight: 600 }}>
                    Remove
                  </button>
                </div>
              )}
              <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-light)' }}>
                Try: <strong>BOOKWORM10</strong> (10%), <strong>DEVPAGE20</strong> (20%), <strong>READMORE30</strong> (30%)
              </div>
            </div>

          </aside>
        </div>
      ) : (
        /* Empty State */
        <div 
          className="empty-state-card"
          style={{
            textAlign: 'center',
            padding: '5rem 2rem',
            border: '2px dashed var(--border-color)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--bg-card)',
            maxWidth: '500px',
            margin: '2rem auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.25rem'
          }}
        >
          <ShoppingBag size={48} style={{ color: 'var(--text-light)' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Your Cart is Empty</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Looks like you haven't added any books to your cart yet. Visit our bookstore to explore and find something to read!
          </p>
          <Link to="/books" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            Start Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
      
      <style>{`
        @media (max-width: 1024px) {
          .cart-layout-split {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .cart-item-card {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .cart-item-card div:last-child {
            align-self: flex-end !important;
            align-items: flex-end !important;
          }
        }
      `}</style>
    </div>
  );
}
