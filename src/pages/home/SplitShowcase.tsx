import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Heading, Text } from '../../components/ui';
import styles from './SplitShowcase.module.css';

interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  fit: string;
  link: string;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'balloon',
    title: 'Balloon Fit',
    subtitle: 'Statement Silhouette',
    description:
      'Relaxed through the hip and thigh with a dramatic taper. The balloon fit creates visual interest while maintaining everyday wearability.',
    image:
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&q=80',
    fit: 'balloon',
    link: '/shop?fit=balloon',
  },
  {
    id: 'barrel',
    title: 'Barrel Fit',
    subtitle: 'Modern Wide Leg',
    description:
      'Wide throughout with subtle ankle taper. The barrel shape offers maximum comfort and contemporary Japanese aesthetic.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=80',
    fit: 'barrel',
    link: '/shop?fit=barrel',
  },
  {
    id: 'straight',
    title: 'Straight Taper',
    subtitle: 'Timeless Classic',
    description:
      'Clean straight lines with gentle taper from knee to ankle. The most versatile trouser for everyday wear.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=80',
    fit: 'straight',
    link: '/shop?fit=straight',
  },
];

export const SplitShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = showcaseItems[activeIndex];

  return (
    <section className={styles.showcase}>
      <div className={styles.grid}>
        {/* Left: Image */}
        <div className={styles.imageSection}>
          <div className={styles.imageContainer}>
            {showcaseItems.map((item, index) => (
              <div
                key={item.id}
                className={`${styles.imageWrapper} ${
                  index === activeIndex ? styles.imageActive : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.image}
                />
              </div>
            ))}
          </div>

          {/* Image Navigation Dots */}
          <div className={styles.imageDots}>
            {showcaseItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                className={`${styles.dot} ${
                  index === activeIndex ? styles.dotActive : ''
                }`}
                aria-label={`View ${item.title}`}
              />
            ))}
          </div>
        </div>

        {/* Right: Content */}
        <div className={styles.contentSection}>
          <div className={styles.contentInner}>
            {/* Fit Navigator */}
            <div className={styles.fitNav}>
              {showcaseItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  className={`${styles.fitButton} ${
                    index === activeIndex ? styles.fitButtonActive : ''
                  }`}
                >
                  <span className={styles.fitNumber}>0{index + 1}</span>
                  <span className={styles.fitName}>{item.title}</span>
                </button>
              ))}
            </div>

            {/* Content */}
            <div className={styles.content}>
              <div className={styles.contentHeader}>
                <Text variant="caption" color="muted" className={styles.subtitle}>
                  {activeItem.subtitle}
                </Text>
                <Heading level={2} className={styles.title}>
                  {activeItem.title}
                </Heading>
              </div>

              <Text className={styles.description}>{activeItem.description}</Text>

              <div className={styles.actions}>
                <Link to={activeItem.link}>
                  <Button variant="primary" size="lg">
                    Shop {activeItem.title}
                  </Button>
                </Link>
                <Link to="/size-guide">
                  <Button variant="outline" size="lg">
                    Size Guide
                  </Button>
                </Link>
              </div>

              {/* Features */}
              <div className={styles.features}>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <Text variant="small">100% Cotton</Text>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <Text variant="small">Made in Cape Town</Text>
                </div>
                <div className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <Text variant="small">Unisex Design</Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
