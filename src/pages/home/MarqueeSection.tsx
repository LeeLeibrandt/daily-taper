import React from 'react';
import styles from './MarqueeSection.module.css';

export const MarqueeSection: React.FC = () => {
  const text = 'DAILY TAPER • MODERN SHAPES • CAPE TOWN • ';

  return (
    <div className={styles.marqueeContainer}>
      <div className={styles.marquee}>
        <div className={styles.marqueeContent}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className={styles.marqueeText}>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
