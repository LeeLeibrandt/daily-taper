import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import styles from './ManifestoSection.module.css';

export const ManifestoSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.background}>
        <img
          src="https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=2000&q=80"
          alt="Cape Town"
          className={styles.backgroundImage}
        />
        <div className={styles.overlay}></div>
      </div>

      <div className={styles.content}>
        <div className={`${styles.manifestoBox} ${isVisible ? styles.visible : ''}`}>
          <div className={styles.manifestoHeader}>
            <span className={styles.line}></span>
            <span className={styles.subtitle}>Our Philosophy</span>
          </div>

          <h2 className={styles.title}>
            Less, but better.
            <br />
            Made for daily wear.
          </h2>

          <div className={styles.statements}>
            <div className={styles.statement}>
              <div className={styles.statementNumber}>01</div>
              <div className={styles.statementContent}>
                <h3 className={styles.statementTitle}>Quality Over Quantity</h3>
                <p className={styles.statementText}>
                  We make fewer things, better. Every trouser is constructed to
                  last, using durable fabrics and reinforced stitching.
                </p>
              </div>
            </div>

            <div className={styles.statement}>
              <div className={styles.statementNumber}>02</div>
              <div className={styles.statementContent}>
                <h3 className={styles.statementTitle}>Timeless Design</h3>
                <p className={styles.statementText}>
                  No trends. Just clean silhouettes rooted in Japanese
                  minimalism and workwear, designed to transcend seasons.
                </p>
              </div>
            </div>

            <div className={styles.statement}>
              <div className={styles.statementNumber}>03</div>
              <div className={styles.statementContent}>
                <h3 className={styles.statementTitle}>Made Locally</h3>
                <p className={styles.statementText}>
                  Designed and manufactured in Cape Town, supporting local
                  craftsmanship and reducing our environmental footprint.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <Link to="/about">
              <Button variant="primary" size="lg">
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
