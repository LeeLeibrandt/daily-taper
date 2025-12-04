import React from 'react';
import { Heading, Text, Divider } from '../../components/ui';
import styles from './AboutPage.module.css';

export const AboutPage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <Text variant="caption" color="secondary">
            Our Story
          </Text>
          <Heading level={1}>About DAILY TAPER</Heading>
        </div>

        {/* Hero Image */}
        <div className={styles.heroImage}>
          <img
            src="https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=1400&q=80"
            alt="Cape Town Studio"
          />
        </div>

        <Divider spacing="xl" />

        {/* Story Section */}
        <section className={styles.contentSection}>
          <Heading level={2}>Modern Shapes for Daily Wear</Heading>
          <div className={styles.textContent}>
            <Text>
              DAILY TAPER was born from a simple observation: the best trousers
              combine Japanese minimalism with everyday wearability. No excess,
              no trends—just clean silhouettes, quality fabrics, and thoughtful
              construction.
            </Text>
            <Text>
              Founded in Cape Town, we focus exclusively on three silhouettes:
              balloon, barrel, and straight taper. Each style is designed to work
              seamlessly with your existing wardrobe, whether you're navigating
              the city or spending time at home.
            </Text>
          </div>
        </section>

        <Divider spacing="xl" />

        {/* Values */}
        <section className={styles.contentSection}>
          <Heading level={2}>What We Believe</Heading>
          <div className={styles.valuesGrid}>
            <div className={styles.value}>
              <Heading level={4}>Quality Over Quantity</Heading>
              <Text>
                We make fewer things, better. Every trouser is constructed to
                last, using durable fabrics and reinforced stitching.
              </Text>
            </div>
            <div className={styles.value}>
              <Heading level={4}>Unisex Design</Heading>
              <Text>
                Good design transcends gender. All our trousers are cut for
                universal wear, sized by measurements rather than binary labels.
              </Text>
            </div>
            <div className={styles.value}>
              <Heading level={4}>Made Locally</Heading>
              <Text>
                Every pair is designed and manufactured in Cape Town, supporting
                local craftsmanship and reducing our environmental footprint.
              </Text>
            </div>
            <div className={styles.value}>
              <Heading level={4}>Timeless Style</Heading>
              <Text>
                We don't chase trends. Our silhouettes are rooted in Japanese
                workwear and streetwear—styles that have proven their longevity.
              </Text>
            </div>
          </div>
        </section>

        <Divider spacing="xl" />

        {/* Process */}
        <section className={styles.contentSection}>
          <Heading level={2}>Our Process</Heading>
          <div className={styles.textContent}>
            <Text>
              Each DAILY TAPER trouser begins with pattern development—refining
              our three core silhouettes through multiple iterations. We source
              fabrics from trusted suppliers, prioritizing natural fibers and
              responsible production.
            </Text>
            <Text>
              Manufacturing happens in our Cape Town studio, where experienced
              seamstresses bring each design to life. From cutting to finishing,
              every step is completed locally, ensuring quality control and fair
              labor practices.
            </Text>
            <Text>
              The result is a trouser that feels considered in every detail—from
              the weight of the fabric to the placement of the pockets.
            </Text>
          </div>
        </section>

        <Divider spacing="xl" />

        {/* Contact CTA */}
        <section className={styles.ctaSection}>
          <Heading level={3}>Want to Learn More?</Heading>
          <Text>
            We're always happy to talk about fit, fabric, or our process. Reach
            out at{' '}
            <a href="mailto:hello@dailytaper.com" className={styles.link}>
              hello@dailytaper.com
            </a>
          </Text>
        </section>
      </div>
    </div>
  );
};
