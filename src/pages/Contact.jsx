import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import Breadcrumb from '../components/Breadcrumb';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const { showToast } = useShop();

  const [formInput, setFormInput] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Mock sending message
    setTimeout(() => {
      setIsSending(false);
      showToast('Thank you for contacting us! We will get back to you shortly.', 'success');
      setFormInput({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="contact-page container section-padding animate-fade-in" style={{ marginTop: '80px' }}>
      <Breadcrumb paths={[{ name: 'Contact Us', url: '/contact' }]} />

      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' }}>Contact Page</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '3rem' }}>Have questions? Send us a message and our support team will reply within 24 hours.</p>

      <div className="contact-layout-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '3rem', marginBottom: '4rem' }}>
        
        {/* Left Column: Cards specs & Map */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Details list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>Contact Channels</h3>
            
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justify: 'center', flexShrink: 0 }}>
                <Phone size={16} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Phone</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>+1 (555) 234-5678</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--accent-light)', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', justify: 'center', flexShrink: 0 }}>
                <Mail size={16} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Email</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>support@pageturn.com</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--secondary-light)', color: 'var(--secondary-color)', display: 'flex', alignItems: 'center', justify: 'center', flexShrink: 0 }}>
                <MapPin size={16} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Store Location</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>100 Innovation Way, Tech District, NY</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', justify: 'center', flexShrink: 0 }}>
                <Clock size={16} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase' }}>Business Hours</span>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Mon - Fri: 9:00 AM - 6:00 PM EST</span>
              </div>
            </div>
          </div>

          {/* Socials buttons bar */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
            <a href="https://github.com" className="social-icon-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://twitter.com" className="social-icon-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="https://linkedin.com" className="social-icon-btn">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>

        {/* Right Column: Form submission */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', padding: '2rem', boxShadow: 'var(--shadow-md)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem' }}>Send a Message</h3>
          
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={formInput.name} onChange={handleInputChange} required className="form-input" placeholder="John Doe" />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email Address</label>
              <input type="email" name="email" value={formInput.email} onChange={handleInputChange} required className="form-input" placeholder="john@example.com" />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Subject</label>
              <input type="text" name="subject" value={formInput.subject} onChange={handleInputChange} required className="form-input" placeholder="Inquiry about book shipping" />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Message</label>
              <textarea name="message" value={formInput.message} onChange={handleInputChange} required className="form-input" placeholder="Write your message here..." style={{ minHeight: '120px', resize: 'vertical' }} />
            </div>

            <button 
              type="submit" 
              disabled={isSending}
              className="btn btn-primary"
              style={{ padding: '0.85rem', width: 'fit-content', gap: '0.5rem', alignSelf: 'flex-start' }}
            >
              {isSending ? 'Sending...' : 'Send Message'}
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Abstract Map block */}
      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', textAlign: 'center' }}>Our Location</h3>
        <div 
          style={{
            height: '350px',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {/* Highly stylized visual abstract map simulation */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15, background: 'radial-gradient(circle, var(--text-light) 10%, transparent 10%)', backgroundSize: '20px 20px' }} />
          
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '2rem', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius)', maxWidth: '400px' }}>
            <MapPin size={32} style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }} />
            <h4 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>PageTurn HQ</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>100 Innovation Way, Tech District, New York, NY 10001</p>
          </div>
        </div>
      </section>
      
      <style>{`
        @media (max-width: 768px) {
          .contact-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
