import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Button } from '../../components/ui';
import styles from './NotFoundPageV2.module.css';

export const NotFoundPage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {/* Animated 404 */}
        <div className={styles.errorCode}>
          <span className={styles.digit}>4</span>
          <span className={styles.digit}>0</span>
          <span className={styles.digit}>4</span>
        </div>

        {/* Message */}
        <div className={styles.message}>
          <Heading level={1} className={styles.title}>
            Page Not Found
          </Heading>
          <Text className={styles.description}>
            The page you're looking for doesn't exist or has been moved.
            <br />
            Let's get you back on track.
          </Text>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <Link to="/">
            <Button variant="primary" size="lg">
              Back to Home
            </Button>
          </Link>
          <Link to="/shop">
            <Button variant="outline" size="lg">
              Browse Shop
            </Button>
          </Link>
        </div>

        {/* Quick Links */}
        <div className={styles.quickLinks}>
          <Text variant="small" color="muted" className={styles.quickLinksLabel}>
            Quick Links
          </Text>
          <div className={styles.linkGrid}>
            <Link to="/shop?fit=balloon" className={styles.quickLink}>
              Balloon Fit
            </Link>
            <Link to="/shop?fit=barrel" className={styles.quickLink}>
              Barrel Fit
            </Link>
            <Link to="/shop?fit=straight" className={styles.quickLink}>
              Straight Taper
            </Link>
            <Link to="/size-guide" className={styles.quickLink}>
              Size Guide
            </Link>
            <Link to="/about" className={styles.quickLink}>
              About Us
            </Link>
            <Link to="/contact" className={styles.quickLink}>
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
