import React from 'react';
import { Link } from 'react-router-dom';
import { Heading, Text, Button } from '../../components/ui';
import styles from './NotFoundPage.module.css';

export const NotFoundPage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.content}>
          <Text variant="caption" color="muted" className={styles.errorCode}>
            404 Error
          </Text>
          <Heading level={1} className={styles.title}>
            Page Not Found
          </Heading>
          <Text className={styles.description}>
            The page you're looking for doesn't exist or has been moved.
          </Text>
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
        </div>
      </div>
    </div>
  );
};
