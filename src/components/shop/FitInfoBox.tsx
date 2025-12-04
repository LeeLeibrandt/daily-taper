import React from 'react';
import { Card, Heading, Text } from '../ui';
import styles from './InfoBox.module.css';

export interface FitInfoBoxProps {
  fitType: string;
  description: string;
  features: string[];
}

export const FitInfoBox: React.FC<FitInfoBoxProps> = ({
  fitType,
  description,
  features,
}) => {
  return (
    <Card padding="lg" className={styles.infoBox}>
      <Heading level={4} className={styles.title}>
        {fitType} Fit
      </Heading>
      <Text className={styles.description}>{description}</Text>
      <ul className={styles.featureList}>
        {features.map((feature, index) => (
          <li key={index} className={styles.feature}>
            {feature}
          </li>
        ))}
      </ul>
    </Card>
  );
};
