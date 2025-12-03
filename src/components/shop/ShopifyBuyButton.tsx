import React, { useEffect, useRef } from 'react';
import { Button } from '../ui';
import styles from './ShopifyBuyButton.module.css';

export interface ShopifyBuyButtonProps {
  productId: string;
  isLoading?: boolean;
  onMount?: () => void;
}

/**
 * Shopify Buy Button Component
 * This component creates a container where the Shopify checkout button will be mounted
 * You need to initialize Shopify SDK and call createShopifyButton with this component's ID
 */
export const ShopifyBuyButton: React.FC<ShopifyBuyButtonProps> = ({
  productId,
  isLoading = false,
  onMount,
}) => {
  const buttonId = `shopify-buy-button-${productId}`;
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current && onMount) {
      hasInitialized.current = true;
      onMount();
    }
  }, [onMount]);

  if (isLoading) {
    return (
      <Button variant="primary" size="lg" fullWidth disabled>
        Loading...
      </Button>
    );
  }

  return (
    <div className={styles.container}>
      <div id={buttonId} className={styles.buttonWrapper}>
        {/* Shopify button will be injected here */}
      </div>
      <noscript>
        <a
          href={`https://your-store.myshopify.com/products/${productId}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="primary" size="lg" fullWidth>
            Buy on Shopify
          </Button>
        </a>
      </noscript>
    </div>
  );
};
