import React from 'react';
import { Heading, Text, Divider } from '../../components/ui';
import { SizeGuideTable } from '../../components/shop';
import sizeGuideData from '../../data/sizeGuide.json';
import styles from './SizeGuidePage.module.css';

export const SizeGuidePage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <Text variant="caption" color="secondary">
            Fit Guide
          </Text>
          <Heading level={1}>Size Guide</Heading>
          <Text className={styles.subtitle}>
            Find your perfect fit. All measurements are in centimeters.
          </Text>
        </div>

        <Divider spacing="xl" />

        {/* Size Chart */}
        <section className={styles.section}>
          <Heading level={2}>Size Chart</Heading>
          <SizeGuideTable data={sizeGuideData} unit="cm" />
        </section>

        <Divider spacing="xl" />

        {/* How to Measure */}
        <section className={styles.section}>
          <Heading level={2}>How to Measure</Heading>
          <div className={styles.measurementGrid}>
            <div className={styles.measurementItem}>
              <Heading level={4}>Waist</Heading>
              <Text>
                Measure around your natural waistline, keeping the tape
                comfortably loose.
              </Text>
            </div>
            <div className={styles.measurementItem}>
              <Heading level={4}>Rise</Heading>
              <Text>
                Measure from the crotch seam to the top of the waistband along
                the center back.
              </Text>
            </div>
            <div className={styles.measurementItem}>
              <Heading level={4}>Thigh</Heading>
              <Text>
                Measure around the fullest part of your thigh, approximately 2"
                below the crotch seam.
              </Text>
            </div>
            <div className={styles.measurementItem}>
              <Heading level={4}>Knee</Heading>
              <Text>
                Measure around your leg at the knee, with your leg slightly bent.
              </Text>
            </div>
            <div className={styles.measurementItem}>
              <Heading level={4}>Leg Opening</Heading>
              <Text>Measure straight across the hem of the trouser leg.</Text>
            </div>
            <div className={styles.measurementItem}>
              <Heading level={4}>Outseam</Heading>
              <Text>
                Measure from the top of the waistband to the bottom of the hem
                along the outside of the leg.
              </Text>
            </div>
          </div>
        </section>

        <Divider spacing="xl" />

        {/* Fit Notes */}
        <section className={styles.section}>
          <Heading level={2}>Fit Notes</Heading>
          <div className={styles.fitNotes}>
            <div className={styles.fitNote}>
              <Heading level={4}>Balloon Fit</Heading>
              <Text>
                Relaxed through the hip and thigh with a high rise. Dramatic
                taper from knee to ankle creates the signature balloon
                silhouette. Best for those who prefer a looser, statement fit.
              </Text>
            </div>
            <div className={styles.fitNote}>
              <Heading level={4}>Barrel Fit</Heading>
              <Text>
                Wide throughout the entire leg with a subtle taper at the ankle.
                Mid-high rise for versatility. Maximum comfort and a contemporary
                look. Ideal for creative and casual styling.
              </Text>
            </div>
            <div className={styles.fitNote}>
              <Heading level={4}>Straight Taper</Heading>
              <Text>
                Our most versatile silhouette. Straight through the hip and thigh
                with a gentle taper from knee to ankle. Regular rise makes it
                perfect for everyday wear and office settings.
              </Text>
            </div>
          </div>
        </section>

        <Divider spacing="xl" />

        {/* Sizing Tips */}
        <section className={styles.section}>
          <Heading level={2}>Sizing Tips</Heading>
          <ul className={styles.tipsList}>
            <li>
              <Text>
                All DAILY TAPER trousers are unisex. Choose based on your waist
                measurement and preferred fit.
              </Text>
            </li>
            <li>
              <Text>
                If you're between sizes, we recommend sizing up for a more
                relaxed fit or down for a slimmer profile.
              </Text>
            </li>
            <li>
              <Text>
                Our trousers are pre-washed to minimize shrinkage, but we
                recommend following care instructions for longevity.
              </Text>
            </li>
            <li>
              <Text>
                Still unsure? Contact us at hello@dailytaper.com and we'll help
                you find your perfect fit.
              </Text>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};
