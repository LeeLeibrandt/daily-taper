import React from 'react';
import { Card, Heading } from '../ui';
import styles from './InfoBox.module.css';

export interface CareInstructionsProps {
  instructions: string[];
}

export const CareInstructions: React.FC<CareInstructionsProps> = ({
  instructions,
}) => {
  return (
    <Card padding="lg" className={styles.infoBox}>
      <Heading level={4} className={styles.title}>
        Care Instructions
      </Heading>
      <ul className={styles.featureList}>
        {instructions.map((instruction, index) => (
          <li key={index} className={styles.feature}>
            {instruction}
          </li>
        ))}
      </ul>
    </Card>
  );
};
