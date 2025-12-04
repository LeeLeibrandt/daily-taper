import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Grid, Button, Skeleton } from '../../components/ui';
import { ProductCard } from '../../components/shop';
import { useFeaturedProducts } from '../../hooks/useProducts';
import styles from './FeaturedProducts.module.css';

export const FeaturedProducts: React.FC = () => {
  const { products, loading } = useFeaturedProducts();

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <Text variant="caption" color="secondary">
            Handpicked Selection
          </Text>
          <Heading level={2}>Featured Products</Heading>
        </div>
        <Link to="/shop">
          <Button variant="ghost">View All →</Button>
        </Link>
      </div>

      {loading ? (
        <Grid columns={3} gap="lg">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <Skeleton height="400px" />
              <Skeleton height="20px" width="60%" style={{ marginTop: '16px' }} />
              <Skeleton height="16px" width="40%" style={{ marginTop: '8px' }} />
            </div>
          ))}
        </Grid>
      ) : (
        <Grid columns={3} gap="lg">
          {products.slice(0, 3).map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.images[0]}
              color={product.color}
              fit={product.fit}
            />
          ))}
        </Grid>
      )}
    </section>
  );
};
