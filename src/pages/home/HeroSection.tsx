import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Heading, Text } from '../../components/ui';
import styles from './HeroSection.module.css';

export const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <Text variant="caption" color="secondary" className={styles.subtitle}>
          Japanese-Inspired Trousers
        </Text>
        <Heading level={1} className={styles.title}>
          Modern Shapes
          <br />
          for Daily Wear
        </Heading>
        <Text className={styles.description}>
          Unisex balloon, barrel, and straight taper silhouettes.
          <br />
          Designed in Cape Town.
        </Text>
        <div className={styles.actions}>
          <Link to="/shop">
            <Button variant="primary" size="lg">
              Shop Collection
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
      <div className={styles.imageWrapper}>
        <img
          src="https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&q=80"
          alt="Daily Taper Trousers"
          className={styles.image}
        />
      </div>
    </section>
  );
};
