import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Button } from '../../components/ui';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './AboutPageV2.module.css';

export const AboutPage: React.FC = () => {
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation();
  const { ref: processRef, isVisible: processVisible} = useScrollAnimation();

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <img
            src="https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=2000&q=80"
            alt="Cape Town Studio"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.labelLine}></span>
            <span>Our Story</span>
          </div>
          <Heading level={1} className={styles.heroTitle}>
            Modern Shapes
            <br />
            for Daily Wear
          </Heading>
          <Text className={styles.heroDescription}>
            Born in Cape Town. Inspired by Tokyo. Made for everyday life.
          </Text>
        </div>
      </section>

      <div className="container">
        {/* Story Section */}
        <section className={styles.storySection}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <div className={styles.sectionHeader}>
                <div className={styles.headerLine}></div>
                <Heading level={2}>The Beginning</Heading>
              </div>

              <div className={styles.storyText}>
                <Text className={styles.paragraph}>
                  DAILY TAPER was born from a simple observation: the best trousers
                  combine Japanese minimalism with everyday wearability. No excess,
                  no trends—just clean silhouettes, quality fabrics, and thoughtful
                  construction.
                </Text>
                <Text className={styles.paragraph}>
                  Founded in Cape Town, we focus exclusively on three silhouettes:
                  balloon, barrel, and straight taper. Each style is designed to work
                  seamlessly with your existing wardrobe, whether you're navigating
                  the city or spending time at home.
                </Text>
                <Text className={styles.paragraph}>
                  We believe in making fewer things, better. Every trouser is a
                  considered piece, designed to last beyond seasons and trends.
                </Text>
              </div>
            </div>

            <div className={styles.storyImage}>
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea1c8347?w=800&q=80"
                alt="Daily Taper workspace"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section
          className={`${styles.valuesSection} ${
            valuesVisible ? styles.visible : ''
          }`}
          ref={valuesRef}
        >
          <div className={styles.sectionHeader}>
            <div className={styles.headerLine}></div>
            <Heading level={2}>What We Believe</Heading>
          </div>

          <div className={styles.valuesGrid}>
            {[
              {
                number: '01',
                title: 'Quality Over Quantity',
                description:
                  'We make fewer things, better. Every trouser is constructed to last, using durable fabrics and reinforced stitching.',
              },
              {
                number: '02',
                title: 'Unisex Design',
                description:
                  'Good design transcends gender. All our trousers are cut for universal wear, sized by measurements rather than binary labels.',
              },
              {
                number: '03',
                title: 'Made Locally',
                description:
                  'Every pair is designed and manufactured in Cape Town, supporting local craftsmanship and reducing our environmental footprint.',
              },
              {
                number: '04',
                title: 'Timeless Style',
                description:
                  "We don't chase trends. Our silhouettes are rooted in Japanese workwear and streetwear—styles that have proven their longevity.",
              },
            ].map((value, index) => (
              <div
                key={value.number}
                className={styles.valueCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.valueNumber}>{value.number}</div>
                <Heading level={3} className={styles.valueTitle}>
                  {value.title}
                </Heading>
                <Text className={styles.valueDescription}>{value.description}</Text>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section
          className={`${styles.processSection} ${
            processVisible ? styles.visible : ''
          }`}
          ref={processRef}
        >
          <div className={styles.processGrid}>
            <div className={styles.processImage}>
              <img
                src="https://images.unsplash.com/photo-1581803118522-7b72a50f7e9f?w=800&q=80"
                alt="Manufacturing process"
              />
            </div>

            <div className={styles.processContent}>
              <div className={styles.sectionHeader}>
                <div className={styles.headerLine}></div>
                <Heading level={2}>Our Process</Heading>
              </div>

              <div className={styles.processSteps}>
                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>01</div>
                  <div>
                    <Heading level={4}>Design & Pattern</Heading>
                    <Text>
                      Each silhouette begins with pattern development—refining our
                      three core fits through multiple iterations.
                    </Text>
                  </div>
                </div>

                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>02</div>
                  <div>
                    <Heading level={4}>Material Sourcing</Heading>
                    <Text>
                      We source fabrics from trusted suppliers, prioritizing natural
                      fibers and responsible production.
                    </Text>
                  </div>
                </div>

                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>03</div>
                  <div>
                    <Heading level={4}>Local Manufacturing</Heading>
                    <Text>
                      Manufacturing happens in our Cape Town studio, where
                      experienced seamstresses bring each design to life.
                    </Text>
                  </div>
                </div>

                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>04</div>
                  <div>
                    <Heading level={4}>Quality Control</Heading>
                    <Text>
                      Every trouser is inspected for quality, ensuring each piece
                      meets our standards before reaching you.
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <Heading level={2} className={styles.ctaTitle}>
              Want to Learn More?
            </Heading>
            <Text className={styles.ctaDescription}>
              We're always happy to talk about fit, fabric, or our process.
            </Text>
            <div className={styles.ctaActions}>
              <Link to="/contact">
                <Button variant="primary" size="lg">
                  Get in Touch
                </Button>
              </Link>
              <Link to="/shop">
                <Button variant="outline" size="lg">
                  Shop Collection
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
