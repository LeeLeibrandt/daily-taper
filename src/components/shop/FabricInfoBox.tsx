import React from 'react';
import { Card, Heading, Text } from '../ui';
import styles from './InfoBox.module.css';

export interface FabricInfoBoxProps {
  composition: string;
  weight?: string;
  features: string[];
}

export const FabricInfoBox: React.FC<FabricInfoBoxProps> = ({
  composition,
  weight,
  features,
}) => {
  return (
    <Card padding="lg" className={styles.infoBox}>
      <Heading level={4} className={styles.title}>
        Fabric
      </Heading>
      <Text className={styles.description}>{composition}</Text>
      {weight && <Text className={styles.weight}>Weight: {weight}</Text>}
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
