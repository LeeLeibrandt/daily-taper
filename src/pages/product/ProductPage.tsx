import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heading,
  Text,
  Button,
  Divider,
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
import styles from './ProductPage.module.css';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { product, loading } = useProduct(id || '');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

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
            <Heading level={2}>Product Not Found</Heading>
            <Text>The product you're looking for doesn't exist.</Text>
            <Link to="/shop">
              <Button variant="primary">Back to Shop</Button>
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
    // In a real app, this would integrate with Shopify Buy Button
    console.log('Add to cart:', { product: product.id, size: selectedSize });
    alert(`Added ${product.name} (Size: ${selectedSize}) to cart!`);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Breadcrumbs */}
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

        {/* Product Grid */}
        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallerySection}>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Product Info */}
          <div className={styles.infoSection}>
            <div className={styles.header}>
              <Text variant="caption" color="muted" className={styles.fit}>
                {product.fit.toUpperCase()} FIT
              </Text>
              <Heading level={1} className={styles.title}>
                {product.name}
              </Heading>
              <Text className={styles.color}>{product.color}</Text>
              <Text className={styles.price}>R {product.price.toFixed(2)}</Text>
            </div>

            <Divider spacing="lg" />

            {/* Description */}
            <Text className={styles.description}>{product.description}</Text>

            <Divider spacing="lg" />

            {/* Size Selector */}
            <SizeSelector
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSizeSelect={setSelectedSize}
              availableSizes={product.availableSizes}
            />

            {/* Size Guide Link */}
            <Link to="/size-guide" className={styles.sizeGuideLink}>
              <Text variant="small">View Size Guide →</Text>
            </Link>

            {/* Add to Cart Button */}
            <div className={styles.actions}>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                disabled={!selectedSize || !product.inStock}
              >
                {!product.inStock
                  ? 'Out of Stock'
                  : selectedSize
                  ? 'Add to Cart'
                  : 'Select a Size'}
              </Button>
            </div>

            {/* Model Info */}
            <div className={styles.modelInfo}>
              <Text variant="small" color="muted">
                Model is {product.modelInfo.height} wearing size{' '}
                {product.modelInfo.size}
              </Text>
            </div>

            <Divider spacing="lg" />

            {/* Shipping Info */}
            <div className={styles.shippingInfo}>
              <Text variant="small">
                <strong>Free shipping</strong> on orders over R1000
              </Text>
              <Text variant="small">Ships within 3-5 business days</Text>
              <Text variant="small">30-day returns & exchanges</Text>
            </div>
          </div>
        </div>

        {/* Product Details */}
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
  );
};
