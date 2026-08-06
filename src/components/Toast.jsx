import React from 'react';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Toast() {
  const { toasts, removeToast } = useShop();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} color="var(--accent-color)" />;
      case 'danger':
        return <AlertTriangle size={20} color="var(--danger-color)" />;
      case 'info':
      default:
        return <Info size={20} color="var(--primary-color)" />;
    }
  };

  return (
    <div className="toast-container" style={{
      position: 'fixed',
      top: '90px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      maxWidth: '350px',
      width: 'calc(100% - 48px)',
      pointerEvents: 'none'
    }}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-item toast-${toast.type}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderLeft: `4px solid ${
              toast.type === 'success'
                ? 'var(--accent-color)'
                : toast.type === 'danger'
                ? 'var(--danger-color)'
                : 'var(--primary-color)'
            }`,
            borderRadius: 'var(--border-radius)',
            boxShadow: 'var(--shadow-lg)',
            pointerEvents: 'auto',
            animation: 'toast-slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          <div style={{ display: 'flex', shrink: 0 }}>
            {getIcon(toast.type)}
          </div>
          <p style={{
            fontSize: '0.9rem',
            fontWeight: 500,
            color: 'var(--text-color)',
            flex: 1,
            margin: 0,
            lineHeight: 1.4
          }}>
            {toast.message}
          </p>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              color: 'var(--text-light)',
              cursor: 'pointer',
              padding: '2px',
              transition: 'var(--transition-fast)'
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-color)')}
            onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-light)')}
          >
            <X size={16} />
          </button>
        </div>
      ))}
      <style>{`
        @keyframes toast-slide-in {
          from {
            opacity: 0;
            transform: translateX(50px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
