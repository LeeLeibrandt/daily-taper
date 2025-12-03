import React from 'react';
import styles from './Divider.module.css';

export interface DividerProps {
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  spacing = 'md',
  className = '',
}) => {
  const classNames = [styles.divider, styles[spacing], className]
    .filter(Boolean)
    .join(' ');

  return <hr className={classNames} />;
};
