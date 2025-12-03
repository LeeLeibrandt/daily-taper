import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui';
import styles from './ProductCard.module.css';

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  color: string;
  fit: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  color,
  fit,
}) => {
  return (
    <Link to={`/product/${id}`} className={styles.link}>
      <Card padding="none" className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={image} alt={name} className={styles.image} />
        </div>
        <div className={styles.content}>
          <p className={styles.fit}>{fit}</p>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.color}>{color}</p>
          <p className={styles.price}>R {price.toFixed(2)}</p>
        </div>
      </Card>
    </Link>
  );
};
