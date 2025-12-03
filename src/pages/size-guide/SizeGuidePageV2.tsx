import React, { useState } from 'react';
import { Heading, Text } from '../../components/ui';
import { SizeGuideTable } from '../../components/shop';
import sizeGuideData from '../../data/sizeGuide.json';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './SizeGuidePageV2.module.css';

const fitTypes = [
  {
    id: 'balloon',
    name: 'Balloon Fit',
    description: 'Relaxed through the hip and thigh with a high rise. Dramatic taper from knee to ankle creates the signature balloon silhouette.',
    best: 'Statement looks, creative styling',
  },
  {
    id: 'barrel',
    name: 'Barrel Fit',
    description: 'Wide throughout with subtle ankle taper. Mid-high rise for versatility. Maximum comfort and contemporary look.',
    best: 'Casual wear, creative styling',
  },
  {
    id: 'straight',
    name: 'Straight Taper',
    description: 'Straight through hip and thigh with gentle taper from knee to ankle. Regular rise makes it perfect for everyday wear.',
    best: 'Everyday wear, office, versatile',
  },
];

export const SizeGuidePage: React.FC = () => {
  const [activeFit, setActiveFit] = useState(0);
  const { ref: measureRef, isVisible: measureVisible } = useScrollAnimation();
  const { ref: fitsRef, isVisible: fitsVisible } = useScrollAnimation();

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.labelDot}></span>
            <span>Find Your Perfect Fit</span>
          </div>
          <Heading level={1} className={styles.heroTitle}>
            Size Guide
          </Heading>
          <Text className={styles.heroDescription}>
            All measurements are in centimeters. Find your perfect fit below.
          </Text>
        </div>
      </section>

      <div className="container">
        {/* Size Chart Section */}
        <section className={styles.chartSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.headerLine}></div>
            <Heading level={2}>Size Chart</Heading>
          </div>
          <SizeGuideTable data={sizeGuideData} unit="cm" />
        </section>

        {/* How to Measure Section */}
        <section
          className={`${styles.measureSection} ${
            measureVisible ? styles.visible : ''
          }`}
          ref={measureRef}
        >
          <div className={styles.sectionHeader}>
            <div className={styles.headerLine}></div>
            <Heading level={2}>How to Measure</Heading>
          </div>

          <div className={styles.measureGrid}>
            {[
              {
                title: 'Waist',
                description:
                  'Measure around your natural waistline, keeping the tape comfortably loose.',
              },
              {
                title: 'Rise',
                description:
                  'Measure from the crotch seam to the top of the waistband along the center back.',
              },
              {
                title: 'Thigh',
                description:
                  'Measure around the fullest part of your thigh, approximately 2" below the crotch seam.',
              },
              {
                title: 'Knee',
                description:
                  'Measure around your leg at the knee, with your leg slightly bent.',
              },
              {
                title: 'Leg Opening',
                description: 'Measure straight across the hem of the trouser leg.',
              },
              {
                title: 'Outseam',
                description:
                  'Measure from the top of the waistband to the bottom of the hem along the outside of the leg.',
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className={styles.measureCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.measureNumber}>0{index + 1}</div>
                <Heading level={4} className={styles.measureTitle}>
                  {item.title}
                </Heading>
                <Text className={styles.measureDescription}>
                  {item.description}
                </Text>
              </div>
            ))}
          </div>
        </section>

        {/* Fit Explorer Section */}
        <section
          className={`${styles.fitsSection} ${fitsVisible ? styles.visible : ''}`}
          ref={fitsRef}
        >
          <div className={styles.sectionHeader}>
            <div className={styles.headerLine}></div>
            <Heading level={2}>Explore Our Fits</Heading>
          </div>

          <div className={styles.fitsContainer}>
            {/* Fit Selector */}
            <div className={styles.fitSelector}>
              {fitTypes.map((fit, index) => (
                <button
                  key={fit.id}
                  onClick={() => setActiveFit(index)}
                  className={`${styles.fitButton} ${
                    activeFit === index ? styles.fitButtonActive : ''
                  }`}
                >
                  <span className={styles.fitNumber}>0{index + 1}</span>
                  <span className={styles.fitName}>{fit.name}</span>
                </button>
              ))}
            </div>

            {/* Fit Details */}
            <div className={styles.fitDetails}>
              <div className={styles.fitContent}>
                <Text variant="caption" className={styles.fitLabel}>
                  Fit Type
                </Text>
                <Heading level={3} className={styles.fitTitle}>
                  {fitTypes[activeFit].name}
                </Heading>
                <Text className={styles.fitDescription}>
                  {fitTypes[activeFit].description}
                </Text>
                <div className={styles.fitBest}>
                  <Text variant="small" color="muted">
                    Best for:
                  </Text>
                  <Text variant="small">{fitTypes[activeFit].best}</Text>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sizing Tips */}
        <section className={styles.tipsSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.headerLine}></div>
            <Heading level={2}>Sizing Tips</Heading>
          </div>

          <div className={styles.tipsGrid}>
            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>👤</div>
              <Heading level={4}>Unisex Sizing</Heading>
              <Text>
                All DAILY TAPER trousers are unisex. Choose based on your waist
                measurement and preferred fit.
              </Text>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>📏</div>
              <Heading level={4}>Between Sizes?</Heading>
              <Text>
                Size up for a more relaxed fit or down for a slimmer profile. When
                in doubt, go with your waist measurement.
              </Text>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>💧</div>
              <Heading level={4}>Pre-Washed</Heading>
              <Text>
                Our trousers are pre-washed to minimize shrinkage. Follow care
                instructions for longevity.
              </Text>
            </div>

            <div className={styles.tipCard}>
              <div className={styles.tipIcon}>💬</div>
              <Heading level={4}>Need Help?</Heading>
              <Text>
                Still unsure? Contact us at{' '}
                <a href="mailto:hello@dailytaper.com" className={styles.link}>
                  hello@dailytaper.com
                </a>{' '}
                for personalized sizing advice.
              </Text>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
