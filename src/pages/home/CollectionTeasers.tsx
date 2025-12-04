import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Card } from '../../components/ui';
import styles from './CollectionTeasers.module.css';

interface Collection {
  name: string;
  fit: string;
  description: string;
  image: string;
}

const collections: Collection[] = [
  {
    name: 'Balloon Fit',
    fit: 'balloon',
    description: 'Relaxed silhouette with dramatic taper',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
  },
  {
    name: 'Barrel Fit',
    fit: 'barrel',
    description: 'Wide leg with modern barrel shape',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
  },
  {
    name: 'Straight Taper',
    fit: 'straight',
    description: 'Classic straight with subtle taper',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80',
  },
];

export const CollectionTeasers: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <Text variant="caption" color="secondary">
          Find Your Fit
        </Text>
        <Heading level={2}>Our Silhouettes</Heading>
      </div>

      <div className={styles.grid}>
        {collections.map((collection) => (
          <Link
            key={collection.fit}
            to={`/shop?fit=${collection.fit}`}
            className={styles.link}
          >
            <Card padding="none" className={styles.card}>
              <div className={styles.imageWrapper}>
                <img
                  src={collection.image}
                  alt={collection.name}
                  className={styles.image}
                />
              </div>
              <div className={styles.content}>
                <Heading level={3} className={styles.name}>
                  {collection.name}
                </Heading>
                <Text className={styles.description}>
                  {collection.description}
                </Text>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};
