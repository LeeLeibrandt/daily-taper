import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heading,
  Text,
  Button,
  Skeleton,
} from '../../components/ui';
import {
  ProductGallery,
  SizeSelector,
  FitInfoBox,
  FabricInfoBox,
  CareInstructions,
} from '../../components/shop';
import { useProduct } from '../../hooks/useProducts';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './ProductPageV2.module.css';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { product, loading } = useProduct(id || '');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { ref: detailsRef, isVisible: detailsVisible } = useScrollAnimation({
    threshold: 0.2,
  });

  if (loading) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.grid}>
            <div>
              <Skeleton height="600px" />
            </div>
            <div>
              <Skeleton height="40px" width="70%" />
              <Skeleton height="20px" width="40%" style={{ marginTop: '16px' }} />
              <Skeleton height="100px" style={{ marginTop: '24px' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.notFound}>
            <div className={styles.notFoundIcon}>404</div>
            <Heading level={2}>Product Not Found</Heading>
            <Text>The product you're looking for doesn't exist.</Text>
            <Link to="/shop">
              <Button variant="primary" size="lg">
                Back to Shop
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    console.log('Add to cart:', { product: product.id, size: selectedSize });
    alert(`Added ${product.name} (Size: ${selectedSize}) to cart!`);
  };

  return (
    <div className={styles.page}>
      {/* Breadcrumbs */}
      <div className={styles.breadcrumbsContainer}>
        <div className="container">
          <div className={styles.breadcrumbs}>
            <Link to="/" className={styles.breadcrumb}>
              Home
            </Link>
            <span className={styles.breadcrumbSeparator}>/</span>
            <Link to="/shop" className={styles.breadcrumb}>
              Shop
            </Link>
            <span className={styles.breadcrumbSeparator}>/</span>
            <span className={styles.breadcrumbCurrent}>{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Product Grid */}
        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallerySection}>
            <div className={styles.fitBadge}>{product.fit} Fit</div>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className={styles.infoSection}>
            <div className={styles.header}>
              <div className={styles.headerTop}>
                <Text variant="caption" color="muted" className={styles.category}>
                  {product.fit.toUpperCase()} FIT
                </Text>
                {product.inStock && (
                  <div className={styles.stockBadge}>
                    <span className={styles.stockDot}></span>
                    In Stock
                  </div>
                )}
              </div>

              <Heading level={1} className={styles.title}>
                {product.name}
              </Heading>

              <div className={styles.priceRow}>
                <Text className={styles.price}>R {product.price.toFixed(2)}</Text>
                <Text className={styles.color}>{product.color}</Text>
              </div>
            </div>

            {/* Description */}
            <div className={styles.description}>
              <Text>{product.description}</Text>
            </div>

            {/* Divider */}
            <div className={styles.divider}></div>

            {/* Size Selector */}
            <div className={styles.sizeSection}>
              <div className={styles.sizeSectionHeader}>
                <Text className={styles.sectionLabel}>Select Size</Text>
                <Link to="/size-guide" className={styles.sizeGuideLink}>
                  Size Guide →
                </Link>
              </div>
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSizeSelect={setSelectedSize}
                availableSizes={product.availableSizes}
              />
            </div>

            {/* Add to Cart */}
            <div className={styles.actions}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                disabled={!selectedSize || !product.inStock}
                className={styles.addToCartButton}
              >
                {!product.inStock
                  ? 'Out of Stock'
                  : selectedSize
                  ? 'Add to Cart — R ' + product.price.toFixed(2)
                  : 'Select a Size'}
              </Button>
            </div>

            {/* Info Grid */}
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>✓</div>
                <div>
                  <Text className={styles.infoTitle}>Free Shipping</Text>
                  <Text variant="small" color="muted">
                    On orders over R1000
                  </Text>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>↻</div>
                <div>
                  <Text className={styles.infoTitle}>30-Day Returns</Text>
                  <Text variant="small" color="muted">
                    Free exchanges
                  </Text>
                </div>
              </div>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📦</div>
                <div>
                  <Text className={styles.infoTitle}>Fast Delivery</Text>
                  <Text variant="small" color="muted">
                    Ships in 3-5 days
                  </Text>
                </div>
              </div>
            </div>

            {/* Model Info */}
            <div className={styles.modelInfo}>
              <Text variant="small" color="muted">
                Model is {product.modelInfo.height} wearing size{' '}
                <strong>{product.modelInfo.size}</strong>
              </Text>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div
          className={`${styles.detailsSection} ${
            detailsVisible ? styles.visible : ''
          }`}
          ref={detailsRef}
        >
          <div className={styles.detailsHeader}>
            <div className={styles.detailsLine}></div>
            <Heading level={2} className={styles.detailsTitle}>
              Product Details
            </Heading>
          </div>

          <div className={styles.detailsGrid}>
            <FitInfoBox
              fitType={product.fit}
              description={product.fitInfo.description}
              features={product.fitInfo.features}
            />
            <FabricInfoBox
              composition={product.fabricInfo.composition}
              weight={product.fabricInfo.weight}
              features={product.fabricInfo.features}
            />
            <CareInstructions instructions={product.careInstructions} />
          </div>
        </div>
      </div>
    </div>
  );
};
