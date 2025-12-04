import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductCardV2.module.css';

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  color: string;
  fit: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  hoverImage,
  color,
  fit,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/product/${id}`}
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className={styles.imageContainer}>
        {/* Main Image */}
        <div className={`${styles.imageWrapper} ${isHovered ? styles.hidden : ''}`}>
          <img src={image} alt={name} className={styles.image} />
        </div>

        {/* Hover Image */}
        {hoverImage && (
          <div className={`${styles.imageWrapper} ${isHovered ? styles.visible : ''}`}>
            <img src={hoverImage} alt={`${name} alternate view`} className={styles.image} />
          </div>
        )}

        {/* Overlay Info */}
        <div className={`${styles.overlay} ${isHovered ? styles.overlayVisible : ''}`}>
          <div className={styles.quickView}>Quick View →</div>
        </div>

        {/* Badge */}
        <div className={styles.badge}>{fit}</div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.price}>R {price.toFixed(2)}</p>
        </div>
        <p className={styles.color}>{color}</p>

        {/* Color Swatches (placeholder) */}
        <div className={styles.swatches}>
          <div className={styles.swatch} style={{ backgroundColor: '#1A1A1A' }} />
          <div className={styles.swatch} style={{ backgroundColor: '#2E3A4A' }} />
          <div className={styles.swatch} style={{ backgroundColor: '#CBBBA0' }} />
        </div>
      </div>
    </Link>
  );
};
