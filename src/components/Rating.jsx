import React from 'react';
import { Star, StarHalf } from 'lucide-react';

export default function Rating({ value = 0, size = 16, showNumber = true }) {
  const stars = [];
  const floorValue = Math.floor(value);
  const hasHalf = value % 1 >= 0.25 && value % 1 < 0.75;
  const ceilValue = value % 1 >= 0.75 ? floorValue + 1 : floorValue;

  for (let i = 1; i <= 5; i++) {
    if (i <= floorValue) {
      stars.push(
        <Star 
          key={i} 
          size={size} 
          fill="var(--secondary-color)" 
          color="var(--secondary-color)" 
        />
      );
    } else if (i === floorValue + 1 && hasHalf) {
      stars.push(
        <div key={i} style={{ position: 'relative', display: 'inline-block' }}>
          <Star size={size} color="var(--text-light)" fill="transparent" />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden' }}>
            <Star size={size} fill="var(--secondary-color)" color="var(--secondary-color)" />
          </div>
        </div>
      );
    } else if (i === floorValue + 1 && value % 1 >= 0.75) {
      stars.push(
        <Star 
          key={i} 
          size={size} 
          fill="var(--secondary-color)" 
          color="var(--secondary-color)" 
        />
      );
    } else {
      stars.push(
        <Star 
          key={i} 
          size={size} 
          color="var(--text-light)" 
          fill="transparent" 
        />
      );
    }
  }

  return (
    <div className="rating-container" style={{ display: 'inline-flex', gap: '2px', alignItems: 'center' }}>
      <div className="stars-wrapper" style={{ display: 'inline-flex' }}>
        {stars}
      </div>
      {showNumber && (
        <span 
          className="rating-number" 
          style={{ 
            marginLeft: '6px', 
            fontSize: '0.85rem', 
            fontWeight: 600, 
            color: 'var(--text-muted)' 
          }}
        >
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}
