import React, { useEffect } from 'react';
import { HeroSection } from './HeroSectionV2';
import { MarqueeSection } from './MarqueeSection';
import { SplitShowcase } from './SplitShowcase';
import { FeaturedProducts } from './FeaturedProductsV2';
import { ManifestoSection } from './ManifestoSection';
import styles from './HomePageV2.module.css';

export const HomePage: React.FC = () => {
  useEffect(() => {
    // Import animations
    import('../../styles/animations.css');
  }, []);

  return (
    <div className={styles.page}>
      {/* Full-screen immersive hero */}
      <HeroSection />

      {/* Animated marquee */}
      <MarqueeSection />

      {/* Split-screen product showcase */}
      <SplitShowcase />

      {/* Featured products with animations */}
      <FeaturedProducts />

      {/* Brand manifesto section */}
      <ManifestoSection />

      {/* Marquee footer */}
      <MarqueeSection />
    </div>
  );
};
