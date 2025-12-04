import React from 'react';
import { HeroSection } from './HeroSection';
import { FeaturedProducts } from './FeaturedProducts';
import { CollectionTeasers } from './CollectionTeasers';
import { BrandStorySection } from './BrandStorySection';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className="container">
        <HeroSection />
      </div>

      <div className="container">
        <FeaturedProducts />
      </div>

      <div className={styles.fullWidth}>
        <div className="container">
          <CollectionTeasers />
        </div>
      </div>

      <div className="container">
        <BrandStorySection />
      </div>
    </div>
  );
};
