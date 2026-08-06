import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import { CreditCard, Truck, CheckCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, cartSubtotal, cartDiscountAmount, shippingFee, taxAmount, cartTotal, clearCart, showToast } = useShop();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card', // default payment card
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="container section-padding" style={{ marginTop: '80px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>No Items in Cart</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>You cannot proceed to checkout with an empty cart.</p>
        <Link to="/books" className="btn btn-primary">Go to Bookstore</Link>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentMethodChange = (method) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock processing timeout
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Order placed successfully! Thank you for shopping with PageTurn.', 'success');
      clearCart();
      navigate('/');
    }, 2000);
  };

  return (
    <div className="checkout-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      <Breadcrumb paths={[
        { name: 'Shopping Cart', url: '/cart' },
        { name: 'Checkout', url: '/checkout' }
      ]} />

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
        
        {/* Left Side: Shipping address & payment forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Billing / Contact details */}
          <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', justify: 'center', width: '24px', height: '24px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 700, borderRadius: '50%' }}>1</span>
              Contact Information
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required className="form-input" placeholder="John" />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required className="form-input" placeholder="Doe" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="form-input" placeholder="john.doe@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="form-input" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
          </div>

          {/* Shipping Address details */}
          <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', justify: 'center', width: '24px', height: '24px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 700, borderRadius: '50%' }}>2</span>
              Shipping Address
            </h3>
            <div className="form-group">
              <label className="form-label">Street Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleInputChange} required className="form-input" placeholder="123 Main St, Apt 4B" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleInputChange} required className="form-input" placeholder="New York" />
              </div>
              <div className="form-group">
                <label className="form-label">Postal / Zip Code</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} required className="form-input" placeholder="10001" />
              </div>
              <div className="form-group">
                <label className="form-label">Country</label>
                <input type="text" name="country" value={formData.country} onChange={handleInputChange} required className="form-input" placeholder="United States" />
              </div>
            </div>
          </div>

          {/* Payment Method details */}
          <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', justify: 'center', width: '24px', height: '24px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 700, borderRadius: '50%' }}>3</span>
              Payment Method
            </h3>

            {/* Toggle tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <button 
                type="button"
                onClick={() => handlePaymentMethodChange('card')}
                className={`btn ${formData.paymentMethod === 'card' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, padding: '0.6rem', fontSize: '0.85rem' }}
              >
                Credit Card
              </button>
              <button 
                type="button"
                onClick={() => handlePaymentMethodChange('cod')}
                className={`btn ${formData.paymentMethod === 'cod' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, padding: '0.6rem', fontSize: '0.85rem' }}
              >
                Cash on Delivery
              </button>
            </div>

            {formData.paymentMethod === 'card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', animation: 'fadeIn 0.3s ease' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Cardholder Name</label>
                  <input type="text" name="cardName" value={formData.cardName} onChange={handleInputChange} required={formData.paymentMethod === 'card'} className="form-input" placeholder="JOHN DOE" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Card Number</label>
                  <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} required={formData.paymentMethod === 'card'} className="form-input" placeholder="0000 0000 0000 0000" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Expiration Date</label>
                    <input type="text" name="cardExpiry" value={formData.cardExpiry} onChange={handleInputChange} required={formData.paymentMethod === 'card'} className="form-input" placeholder="MM/YY" />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">CVV</label>
                    <input type="password" name="cardCvv" value={formData.cardCvv} onChange={handleInputChange} required={formData.paymentMethod === 'card'} className="form-input" placeholder="123" />
                  </div>
                </div>
              </div>
            )}

            {formData.paymentMethod === 'cod' && (
              <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', animation: 'fadeIn 0.3s ease' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Pay cash at the time of delivery. A verification call will be placed prior to dispatching your books.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Order Summary details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div 
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-lg)',
              padding: '2rem',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Order Details</h3>

            {/* List of checkout books */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '180px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.25rem' }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                    {item.title} <strong style={{ color: 'var(--text-color)' }}>x{item.quantity}</strong>
                  </span>
                  <span style={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Price segments */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {cartDiscountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-color)' }}>
                  <span>Discount</span>
                  <span>-${cartDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Tax (8%)</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Grand Total */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', marginBottom: '1.5rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary-color)' }}>${cartTotal.toFixed(2)}</span>
            </div>

            {/* Place Order submit */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.9rem', gap: '0.5rem' }}
            >
              {isSubmitting ? 'Processing Transaction...' : 'Place Order Now'}
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-light)', fontSize: '0.8rem', justifyContent: 'center' }}>
            <ShieldCheck size={16} />
            <span>Secure 256-bit SSL encrypted checkout</span>
          </div>

          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
            <ArrowLeft size={14} />
            Back to Cart
          </Link>
        </div>

      </form>
      
      <style>{`
        @media (max-width: 1024px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
