import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Button, Divider } from '../../components/ui';
import styles from './BrandStorySection.module.css';

export const BrandStorySection: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.imageWrapper}>
          <img
            src="https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=800&q=80"
            alt="Cape Town Studio"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <Text variant="caption" color="secondary">
            Our Story
          </Text>
          <Heading level={2} className={styles.title}>
            Japanese Minimalism
            <br />
            Meets Cape Town
          </Heading>
          <Divider spacing="md" />
          <Text className={styles.description}>
            DAILY TAPER was born from a simple idea: create trousers that blend
            Japanese minimal aesthetics with the relaxed energy of Cape Town.
          </Text>
          <Text className={styles.description}>
            Every piece is thoughtfully designed and locally made, focusing on
            fit, quality, and timeless style. We believe in making fewer things,
            better.
          </Text>
          <Link to="/about">
            <Button variant="outline">Read Our Story</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
