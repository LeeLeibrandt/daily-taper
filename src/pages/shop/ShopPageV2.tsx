import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heading, Text, Grid } from '../../components/ui';
import { ProductCard } from '../../components/shop/ProductCardV2';
import { useProducts } from '../../hooks/useProducts';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './ShopPageV2.module.css';

const fitTypes = [
  { id: 'all', label: 'All Styles', description: 'Browse complete collection' },
  { id: 'balloon', label: 'Balloon', description: 'Relaxed with dramatic taper' },
  { id: 'barrel', label: 'Barrel', description: 'Wide leg, modern silhouette' },
  { id: 'straight', label: 'Straight Taper', description: 'Classic everyday fit' },
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const fitFilter = searchParams.get('fit') || 'all';

  useEffect(() => {
    if (fitFilter === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.fit === fitFilter));
    }
  }, [products, fitFilter]);

  const setFitFilter = (fit: string) => {
    if (fit === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ fit });
    }
  };

  const activeFit = fitTypes.find((f) => f.id === fitFilter) || fitTypes[0];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>
            <span>Home</span>
            <span className={styles.separator}>/</span>
            <span>Shop</span>
          </div>
          <Heading level={1} className={styles.heroTitle}>
            {activeFit.label === 'All Styles' ? 'Shop Collection' : activeFit.label}
          </Heading>
          <Text className={styles.heroDescription}>
            {activeFit.description}
          </Text>
        </div>
      </section>

      <div className="container">
        {/* Filter Bar */}
        <div className={`${styles.filterSection} ${isVisible ? styles.visible : ''}`} ref={ref}>
          <div className={styles.filterGrid}>
            {fitTypes.map((fit) => (
              <button
                key={fit.id}
                onClick={() => setFitFilter(fit.id)}
                className={`${styles.filterCard} ${
                  fitFilter === fit.id ? styles.filterCardActive : ''
                }`}
              >
                <div className={styles.filterCardInner}>
                  <span className={styles.filterLabel}>{fit.label}</span>
                  <span className={styles.filterDescription}>{fit.description}</span>
                  <div className={styles.filterIndicator}></div>
                </div>
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className={styles.resultsBar}>
            <div className={styles.resultsInfo}>
              <span className={styles.resultsCount}>
                {loading ? '...' : filteredProducts.length}
              </span>
              <span className={styles.resultsLabel}>
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </span>
            </div>
            <div className={styles.sortOptions}>
              <button className={styles.sortButton}>
                Sort by: <strong>Featured</strong>
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className={styles.productsSection}>
          {loading ? (
            <Grid columns={3} gap="lg">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className={styles.skeleton}></div>
              ))}
            </Grid>
          ) : filteredProducts.length > 0 ? (
            <Grid columns={3} gap="lg">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={styles.productItem}
                  style={{ animationDelay: `${index * 0.05}s` }}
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
          ) : (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>∅</div>
              <Heading level={3}>No Products Found</Heading>
              <Text>Try selecting a different fit type</Text>
              <button
                onClick={() => setFitFilter('all')}
                className={styles.resetButton}
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
