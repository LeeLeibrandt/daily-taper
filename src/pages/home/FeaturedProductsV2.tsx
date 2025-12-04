import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Grid } from '../../components/ui';
import { ProductCard } from '../../components/shop/ProductCardV2';
import { useFeaturedProducts } from '../../hooks/useProducts';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './FeaturedProductsV2.module.css';

export const FeaturedProducts: React.FC = () => {
  const { products, loading } = useFeaturedProducts();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        {/* Header */}
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.headerContent}>
            <div className={styles.label}>
              <span className={styles.labelLine}></span>
              <span className={styles.labelText}>Featured</span>
            </div>
            <Heading level={2} className={styles.title}>
              New Arrivals
            </Heading>
            <Text className={styles.description}>
              Discover our latest Japanese-inspired silhouettes
            </Text>
          </div>
          <Link to="/shop" className={styles.viewAllLink}>
            <span>View All Products</span>
            <span className={styles.arrow}>→</span>
          </Link>
        </div>

        {/* Products Grid */}
        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {loading ? (
            <Grid columns={3} gap="lg">
              {[1, 2, 3].map((i) => (
                <div key={i} className={styles.skeleton}></div>
              ))}
            </Grid>
          ) : (
            <Grid columns={3} gap="lg">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={styles.productItem}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.images[0]}
                    hoverImage={product.images[1]}
                    color={product.color}
                    fit={product.fit}
                  />
                </div>
              ))}
            </Grid>
          )}
        </div>
      </div>
    </section>
  );
};
