import React from 'react';
import styles from './Text.module.css';

export interface TextProps {
  children: React.ReactNode;
  variant?: 'body' | 'caption' | 'small' | 'large';
  color?: 'primary' | 'secondary' | 'muted';
  align?: 'left' | 'center' | 'right';
  weight?: 'light' | 'normal' | 'medium' | 'semibold';
  className?: string;
  as?: 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  color = 'primary',
  align = 'left',
  weight = 'normal',
  className = '',
  as: Tag = 'p',
}) => {
  const classNames = [
    styles.text,
    styles[variant],
    styles[`color-${color}`],
    styles[`align-${align}`],
    styles[`weight-${weight}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classNames}>{children}</Tag>;
};
