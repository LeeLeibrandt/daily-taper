import React from 'react';
import styles from './SizeSelector.module.css';

export interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string | null;
  onSizeSelect: (size: string) => void;
  availableSizes?: string[];
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selectedSize,
  onSizeSelect,
  availableSizes = sizes,
}) => {
  return (
    <div className={styles.container}>
      <label className={styles.label}>Select Size</label>
      <div className={styles.sizeGrid}>
        {sizes.map((size) => {
          const isAvailable = availableSizes.includes(size);
          const isSelected = selectedSize === size;

          return (
            <button
              key={size}
              onClick={() => isAvailable && onSizeSelect(size)}
              disabled={!isAvailable}
              className={`${styles.sizeButton} ${
                isSelected ? styles.selected : ''
              } ${!isAvailable ? styles.unavailable : ''}`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
};
