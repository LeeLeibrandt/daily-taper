import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heading, Text, Grid, Skeleton } from '../../components/ui';
import { ProductCard } from '../../components/shop';
import { useProducts } from '../../hooks/useProducts';
import styles from './ShopPage.module.css';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState(products);

  const fitFilter = searchParams.get('fit');

  useEffect(() => {
    if (fitFilter) {
      setFilteredProducts(products.filter((p) => p.fit === fitFilter));
    } else {
      setFilteredProducts(products);
    }
  }, [products, fitFilter]);

  const clearFilters = () => {
    setSearchParams({});
  };

  const setFitFilter = (fit: string) => {
    setSearchParams({ fit });
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <div>
            <Text variant="caption" color="secondary">
              All Products
            </Text>
            <Heading level={1}>Shop Collection</Heading>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <button
            onClick={clearFilters}
            className={`${styles.filterButton} ${!fitFilter ? styles.active : ''}`}
          >
            All
          </button>
          <button
            onClick={() => setFitFilter('balloon')}
            className={`${styles.filterButton} ${
              fitFilter === 'balloon' ? styles.active : ''
            }`}
          >
            Balloon
          </button>
          <button
            onClick={() => setFitFilter('barrel')}
            className={`${styles.filterButton} ${
              fitFilter === 'barrel' ? styles.active : ''
            }`}
          >
            Barrel
          </button>
          <button
            onClick={() => setFitFilter('straight')}
            className={`${styles.filterButton} ${
              fitFilter === 'straight' ? styles.active : ''
            }`}
          >
            Straight Taper
          </button>
        </div>

        {/* Results Count */}
        <div className={styles.resultsCount}>
          <Text variant="small" color="muted">
            {loading ? 'Loading...' : `${filteredProducts.length} products`}
          </Text>
        </div>

        {/* Product Grid */}
        {loading ? (
          <Grid columns={3} gap="lg">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i}>
                <Skeleton height="400px" />
                <Skeleton height="20px" width="60%" style={{ marginTop: '16px' }} />
                <Skeleton height="16px" width="40%" style={{ marginTop: '8px' }} />
              </div>
            ))}
          </Grid>
        ) : filteredProducts.length > 0 ? (
          <Grid columns={3} gap="lg">
            {filteredProducts.map((product) => (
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
        ) : (
          <div className={styles.empty}>
            <Text>No products found matching your filters.</Text>
          </div>
        )}
      </div>
    </div>
  );
};
