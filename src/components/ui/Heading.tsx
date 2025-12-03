import React from 'react';
import styles from './Heading.module.css';

export interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
}

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  className = '',
  align = 'left',
  weight = 'semibold',
}) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const classNames = [
    styles.heading,
    styles[`align-${align}`],
    styles[`weight-${weight}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classNames}>{children}</Tag>;
};
